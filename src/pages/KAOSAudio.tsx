import { useState, useRef } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Play, Pause, SkipForward, SkipBack, Music, Radio, Volume2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function KAOSAudio() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState(0);
  const [volume, setVolume] = useState([70]);
  const audioRef = useRef<HTMLAudioElement>(null);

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

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const nextTrack = () => {
    setCurrentTrack((prev) => (prev + 1) % tracks.length);
  };

  const prevTrack = () => {
    setCurrentTrack((prev) => (prev - 1 + tracks.length) % tracks.length);
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <Music className="h-8 w-8 text-primary" />
        <h1 className="text-4xl font-bold text-gradient-epic">KAOS Audio 3D</h1>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Card className="p-8 glass-epic border-primary/20 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent" />
            <div className="relative z-10">
              <div className="flex items-center gap-6 mb-6">
                <div className="text-8xl animate-pulse">{tracks[currentTrack].cover}</div>
                <div className="flex-1">
                  <h2 className="text-3xl font-bold mb-2">{tracks[currentTrack].title}</h2>
                  <p className="text-xl text-muted-foreground mb-3">
                    {tracks[currentTrack].artist}
                  </p>
                  <div className="flex gap-2">
                    <Badge variant="secondary">{tracks[currentTrack].genre}</Badge>
                    <Badge variant="outline">{tracks[currentTrack].duration}</Badge>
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
                  >
                    {isPlaying ? (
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
                    value={volume}
                    onValueChange={setVolume}
                    max={100}
                    step={1}
                    className="flex-1"
                  />
                  <span className="text-sm text-muted-foreground w-12 text-right">
                    {volume[0]}%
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
          <Card className="p-6 glass-epic">
            <h3 className="text-xl font-bold mb-4">Playlist</h3>
            <div className="space-y-2">
              {tracks.map((track, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTrack(index)}
                  className={`w-full p-3 rounded-lg text-left transition-all ${
                    index === currentTrack
                      ? "bg-primary/20 border border-primary/40"
                      : "bg-background/50 hover:bg-background/80"
                  }`}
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
                <label className="text-sm font-medium mb-2 block">Reverberación</label>
                <Slider defaultValue={[50]} max={100} step={1} />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Profundidad 3D</label>
                <Slider defaultValue={[70]} max={100} step={1} />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Resonancia</label>
                <Slider defaultValue={[40]} max={100} step={1} />
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
