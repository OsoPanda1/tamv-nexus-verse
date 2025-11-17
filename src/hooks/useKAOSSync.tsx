import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import type { RealtimeChannel } from "@supabase/supabase-js";

interface KAOSSession {
  id: string;
  title: string;
  host_id: string;
  current_track: number;
  is_playing: boolean;
  playback_position: number;
  volume: number;
  reverb: number;
  depth_3d: number;
  resonance: number;
}

interface Participant {
  userId: string;
  username: string;
  joinedAt: string;
}

export const useKAOSSync = (sessionId?: string) => {
  const [session, setSession] = useState<KAOSSession | null>(null);
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [channel, setChannel] = useState<RealtimeChannel | null>(null);
  const [isHost, setIsHost] = useState(false);
  const { toast } = useToast();

  // Create or join session
  const createSession = async (title: string) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      toast({
        title: "Error",
        description: "Debes iniciar sesión para crear una sesión",
        variant: "destructive",
      });
      return null;
    }

    const { data, error } = await supabase
      .from("kaos_sessions")
      .insert({
        title,
        host_id: user.id,
      })
      .select()
      .single();

    if (error) {
      toast({
        title: "Error",
        description: "No se pudo crear la sesión",
        variant: "destructive",
      });
      return null;
    }

    setIsHost(true);
    return data.id;
  };

  // Update session state (only host)
  const updateSession = useCallback(async (updates: Partial<KAOSSession>) => {
    if (!session || !isHost) return;

    const { error } = await supabase
      .from("kaos_sessions")
      .update({
        ...updates,
        updated_at: new Date().toISOString(),
      })
      .eq("id", session.id);

    if (error) {
      console.error("Error updating session:", error);
    }
  }, [session, isHost]);

  // Setup realtime subscription
  useEffect(() => {
    if (!sessionId) return;

    const setupRealtime = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      // Fetch session data
      const { data: sessionData } = await supabase
        .from("kaos_sessions")
        .select("*")
        .eq("id", sessionId)
        .single();

      if (sessionData) {
        setSession(sessionData);
        setIsHost(sessionData.host_id === user.id);
      }

      // Create channel for this session
      const realtimeChannel = supabase.channel(`kaos-session-${sessionId}`);

      // Subscribe to database changes
      realtimeChannel
        .on(
          "postgres_changes",
          {
            event: "UPDATE",
            schema: "public",
            table: "kaos_sessions",
            filter: `id=eq.${sessionId}`,
          },
          (payload) => {
            console.log("Session updated:", payload);
            setSession(payload.new as KAOSSession);
          }
        )
        .on("presence", { event: "sync" }, () => {
          const state = realtimeChannel.presenceState();
          const users: Participant[] = [];
          Object.values(state).forEach((presences) => {
            presences.forEach((presence: any) => {
              if (presence.userId) {
                users.push(presence as Participant);
              }
            });
          });
          setParticipants(users);
        })
        .on("presence", { event: "join" }, ({ key, newPresences }) => {
          console.log("User joined:", key, newPresences);
        })
        .on("presence", { event: "leave" }, ({ key, leftPresences }) => {
          console.log("User left:", key, leftPresences);
        })
        .subscribe(async (status) => {
          if (status === "SUBSCRIBED") {
            // Track user presence
            const { data: profile } = await supabase
              .from("profiles")
              .select("username")
              .eq("id", user.id)
              .single();

            await realtimeChannel.track({
              userId: user.id,
              username: profile?.username || "Anónimo",
              joinedAt: new Date().toISOString(),
            });

            toast({
              title: "Conectado",
              description: "Te has unido al concierto en vivo",
            });
          }
        });

      setChannel(realtimeChannel);
    };

    setupRealtime();

    return () => {
      if (channel) {
        channel.unsubscribe();
      }
    };
  }, [sessionId, toast]);

  return {
    session,
    participants,
    isHost,
    createSession,
    updateSession,
  };
};
