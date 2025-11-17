import { useState, useRef, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Play, Pause, SkipForward, SkipBack, Music, Radio, Volume2, Users, Wifi } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useKAOSSync } from "@/hooks/useKAOSSync";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useToast } from "@/hooks/use-toast";

export default function KAOSAudio() {
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [sessionTitle, setSessionTitle] = useState("");
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const { toast } = useToast();
  
  const { session, participants, isHost, createSession, updateSession } = useKAOSSync(sessionId || undefined);
  
  const [localVolume, setLocalVolume] = useState([70]);
  const [localReverb, setLocalReverb] = useState([50]);
  const [localDepth, setLocalDepth] = useState([70]);
  const [localResonance, setLocalResonance] = useState([40]);

  const tracks = [
    {
      title: "Quantum Symphony",
      artist: "Isabella AI",
      genre: "Ambient",
      duration: "4:23",
      cover: "🎵",
    },
    {
      title: "Digital Dreams",
      artist: "TAMV Collective",
      genre: "Electronic",
      duration: "3:45",
      cover: "🎶",
    },
    {
      title: "Neural Waves",
      artist: "OsoPanda1",
      genre: "Experimental",
      duration: "5:12",
      cover: "🎼",
    },
  ];

  // Sync with session state
  useEffect(() => {
    if (session) {
      setLocalVolume([session.volume]);
      setLocalReverb([session.reverb]);
      setLocalDepth([session.depth_3d]);
      setLocalResonance([session.resonance]);
    }
  }, [session]);

  const handleCreateSession = async () => {
    if (!sessionTitle.trim()) {
      toast({
        title: "Error",
        description: "Ingresa un título para la sesión",
        variant: "destructive",
      });
      return;
    }
    
    const newSessionId = await createSession(sessionTitle);
    if (newSessionId) {
      setSessionId(newSessionId);
      setShowCreateDialog(false);
      toast({
        title: "¡Sesión creada!",
        description: "Comparte el ID de sesión con otros usuarios",
      });
    }
  };

  const togglePlay = async () => {
    if (!session) return;
    await updateSession({ is_playing: !session.is_playing });
  };

  const nextTrack = async () => {
    if (!session) return;
    const newTrack = (session.current_track + 1) % tracks.length;
    await updateSession({ current_track: newTrack });
  };

  const prevTrack = async () => {
    if (!session) return;
    const newTrack = (session.current_track - 1 + tracks.length) % tracks.length;
    await updateSession({ current_track: newTrack });
  };

  const handleVolumeChange = (value: number[]) => {
    setLocalVolume(value);
    if (isHost) {
      updateSession({ volume: value[0] });
    }
  };

  const handleReverbChange = (value: number[]) => {
    setLocalReverb(value);
    if (isHost) {
      updateSession({ reverb: value[0] });
    }
  };

  const handleDepthChange = (value: number[]) => {
    setLocalDepth(value);
    if (isHost) {
      updateSession({ depth_3d: value[0] });
    }
  };

  const handleResonanceChange = (value: number[]) => {
    setLocalResonance(value);
    if (isHost) {
      updateSession({ resonance: value[0] });
    }
  };

  const currentTrackData = session ? tracks[session.current_track] : tracks[0];

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Music className="h-8 w-8 text-primary" />
          <h1 className="text-4xl font-bold text-gradient-epic">KAOS Audio 3D</h1>
        </div>
        
        {!sessionId ? (
          <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-epic">
                <Wifi className="mr-2 h-4 w-4" />
                Crear Sesión Live
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Crear Sesión de Concierto</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <Input
                  placeholder="Título del concierto"
                  value={sessionTitle}
                  onChange={(e) => setSessionTitle(e.target.value)}
                />
                <Button onClick={handleCreateSession} className="w-full">
                  Crear y Compartir
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        ) : (
          <div className="flex items-center gap-4">
            <Badge variant="default" className="bg-gradient-epic">
              <Wifi className="mr-2 h-3 w-3" />
              LIVE
            </Badge>
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">{participants.length} conectados</span>
            </div>
            {isHost && (
              <Badge variant="outline">Host</Badge>
            )}
          </div>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Card className="p-8 glass-epic border-primary/20 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent" />
            <div className="relative z-10">
              <div className="flex items-center gap-6 mb-6">
                <div className="text-8xl animate-pulse">{currentTrackData.cover}</div>
                <div className="flex-1">
                  <h2 className="text-3xl font-bold mb-2">{currentTrackData.title}</h2>
                  <p className="text-xl text-muted-foreground mb-3">
                    {currentTrackData.artist}
                  </p>
                  <div className="flex gap-2">
                    <Badge variant="secondary">{currentTrackData.genre}</Badge>
                    <Badge variant="outline">{currentTrackData.duration}</Badge>
                    {sessionId && (
                      <Badge variant="default" className="bg-gradient-epic">
                        <Wifi className="mr-1 h-3 w-3" />
                        Sincronizado
                      </Badge>
                    )}
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <Slider
                  defaultValue={[33]}
                  max={100}
                  step={1}
                  className="cursor-pointer"
                />

                <div className="flex items-center justify-center gap-4">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={prevTrack}
                    className="glass-effect"
                  >
                    <SkipBack className="h-5 w-5" />
                  </Button>

                  <Button
                    size="lg"
                    onClick={togglePlay}
                    className="h-16 w-16 rounded-full bg-gradient-epic"
                    disabled={!isHost && !!sessionId}
                  >
                    {session?.is_playing ? (
                      <Pause className="h-7 w-7" />
                    ) : (
                      <Play className="h-7 w-7 ml-1" />
                    )}
                  </Button>

                  <Button
                    variant="outline"
                    size="icon"
                    onClick={nextTrack}
                    className="glass-effect"
                  >
                    <SkipForward className="h-5 w-5" />
                  </Button>
                </div>

                <div className="flex items-center gap-3">
                  <Volume2 className="h-5 w-5 text-muted-foreground" />
                  <Slider
                    value={localVolume}
                    onValueChange={handleVolumeChange}
                    max={100}
                    step={1}
                    className="flex-1"
                    disabled={!isHost && !!sessionId}
                  />
                  <span className="text-sm text-muted-foreground w-12 text-right">
                    {localVolume[0]}%
                  </span>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6 glass-epic">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Radio className="h-5 w-5 text-primary" />
              Visualización 3D
            </h3>
            <div className="aspect-video bg-gradient-to-br from-primary/20 via-purple-500/20 to-pink-500/20 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <Music className="h-16 w-16 mx-auto mb-4 text-primary animate-pulse" />
                <p className="text-muted-foreground">
                  Visualizador de audio espacial 3D
                </p>
              </div>
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          {sessionId && participants.length > 0 && (
            <Card className="p-6 glass-epic">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                Oyentes ({participants.length})
              </h3>
              <div className="space-y-2 max-h-32 overflow-y-auto">
                {participants.map((participant, index) => (
                  <div key={index} className="flex items-center gap-3 p-2 rounded-lg bg-background/50">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback>{participant.username[0]?.toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <span className="text-sm font-medium">{participant.username}</span>
                    <div className="ml-auto">
                      <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}

          <Card className="p-6 glass-epic">
            <h3 className="text-xl font-bold mb-4">Playlist</h3>
            <div className="space-y-2">
              {tracks.map((track, index) => (
                <button
                  key={index}
                  onClick={() => isHost && updateSession({ current_track: index })}
                  disabled={!isHost && !!sessionId}
                  className={`w-full p-3 rounded-lg text-left transition-all ${
                    index === (session?.current_track ?? 0)
                      ? "bg-primary/20 border border-primary/40"
                      : "bg-background/50 hover:bg-background/80"
                  } ${!isHost && sessionId ? "opacity-50 cursor-not-allowed" : ""}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{track.cover}</span>
                    <div className="flex-1">
                      <p className="font-medium">{track.title}</p>
                      <p className="text-sm text-muted-foreground">{track.artist}</p>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {track.duration}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </Card>

          <Card className="p-6 glass-epic">
            <h3 className="text-xl font-bold mb-4">Efectos Espaciales</h3>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">
                  Reverberación: {localReverb[0]}%
                </label>
                <Slider 
                  value={localReverb} 
                  onValueChange={handleReverbChange}
                  max={100} 
                  step={1}
                  disabled={!isHost && !!sessionId}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">
                  Profundidad 3D: {localDepth[0]}%
                </label>
                <Slider 
                  value={localDepth}
                  onValueChange={handleDepthChange}
                  max={100} 
                  step={1}
                  disabled={!isHost && !!sessionId}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">
                  Resonancia: {localResonance[0]}%
                </label>
                <Slider 
                  value={localResonance}
                  onValueChange={handleResonanceChange}
                  max={100} 
                  step={1}
                  disabled={!isHost && !!sessionId}
                />
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
