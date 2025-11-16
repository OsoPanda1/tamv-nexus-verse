import { useState, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface IsabellaMessage {
  id: string;
  content: string;
  message_role: "user" | "assistant";
  emotional_analysis?: any;
  created_at: string;
}

export const useIsabella = () => {
  const [messages, setMessages] = useState<IsabellaMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);

  const loadConversation = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from("isabella_conversations")
        .select("*")
        .order("created_at", { ascending: true });

      if (error) throw error;
      setMessages(data as any || []);
    } catch (error) {
      console.error("Error loading conversation:", error);
      toast.error("Error al cargar conversación con Isabella");
    }
  }, []);

  const sendMessage = useCallback(async (content: string) => {
    if (!content.trim()) return;

    setIsLoading(true);
    setIsTyping(true);

    try {
      // Save user message
      const { data: userMessage, error: userError } = await supabase
        .from("isabella_conversations")
        .insert({
          content,
          message_role: "user",
        })
        .select()
        .single();

      if (userError) throw userError;

      setMessages(prev => [...prev, userMessage as any]);

      // Call Isabella AI endpoint
      const { data: response, error: aiError } = await supabase.functions.invoke(
        "isabella-chat",
        {
          body: {
            message: content,
            conversationHistory: messages.map(m => ({
              role: m.message_role,
              content: m.content,
            })),
          },
        }
      );

      if (aiError) throw aiError;

      // Save Isabella's response
      const { data: isabellaMessage, error: responseError } = await supabase
        .from("isabella_conversations")
        .insert({
          content: response.message,
          message_role: "assistant",
          emotional_analysis: response.emotional_analysis,
        })
        .select()
        .single();

      if (responseError) throw responseError;

      setMessages(prev => [...prev, isabellaMessage as any]);

      // Show emotional insight
      if (response.emotional_analysis) {
        const { mood, intensity } = response.emotional_analysis;
        toast.success(`Isabella percibe: ${mood}`, {
          description: `Intensidad emocional: ${Math.round(intensity * 100)}%`,
        });
      }
    } catch (error) {
      console.error("Error sending message:", error);
      toast.error("Error al comunicarse con Isabella AI");
    } finally {
      setIsLoading(false);
      setIsTyping(false);
    }
  }, [messages]);

  const clearConversation = useCallback(async () => {
    try {
      const { error } = await supabase
        .from("isabella_conversations")
        .delete()
        .neq("id", "00000000-0000-0000-0000-000000000000");

      if (error) throw error;
      setMessages([]);
      toast.success("Conversación reiniciada");
    } catch (error) {
      console.error("Error clearing conversation:", error);
      toast.error("Error al reiniciar conversación");
    }
  }, []);

  const analyzeEmotion = useCallback((text: string) => {
    // Basic EOCT™ emotional analysis
    const emotions = {
      joy: ["feliz", "alegre", "contento", "emocionado", "genial"],
      sadness: ["triste", "deprimido", "melancólico", "solo", "vacío"],
      anger: ["enojado", "molesto", "furioso", "irritado", "frustrado"],
      fear: ["miedo", "asustado", "ansioso", "preocupado", "nervioso"],
      love: ["amor", "cariño", "quiero", "amo", "aprecio"],
    };

    const detected: Record<string, number> = {};
    const lowerText = text.toLowerCase();

    Object.entries(emotions).forEach(([emotion, keywords]) => {
      const matches = keywords.filter(keyword => lowerText.includes(keyword));
      if (matches.length > 0) {
        detected[emotion] = matches.length;
      }
    });

    return detected;
  }, []);

  return {
    messages,
    isLoading,
    isTyping,
    sendMessage,
    loadConversation,
    clearConversation,
    analyzeEmotion,
  };
};
