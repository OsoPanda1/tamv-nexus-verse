import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Play, Pause, Volume2, VolumeX, Maximize2, Settings,
  Radio, Heart, Share2, Flag, MoreVertical, Minimize2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";

interface StreamingPlayerProps {
  streamUrl?: string;
  thumbnail: string;
  title: string;
  streamer: string;
  viewers: number;
  isLive?: boolean;
  onViewerInteraction?: (type: string) => void;
}

export const StreamingPlayer = ({
  streamUrl,
  thumbnail,
  title,
  streamer,
  viewers,
  isLive = true,
  onViewerInteraction
}: StreamingPlayerProps) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(80);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(Math.floor(Math.random() * 5000) + 1000);
  const containerRef = useRef<HTMLDivElement>(null);
  const controlsTimeoutRef = useRef<ReturnType<typeof setTimeout>>();

  // Auto-hide controls
  useEffect(() => {
    if (showControls) {
      controlsTimeoutRef.current = setTimeout(() => {
        setShowControls(false);
      }, 3000);
    }
    return () => {
      if (controlsTimeoutRef.current) {
        clearTimeout(controlsTimeoutRef.current);
      }
    };
  }, [showControls]);

  const handleMouseMove = () => {
    setShowControls(true);
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const handleLike = () => {
    setLiked(!liked);
    setLikeCount(prev => liked ? prev - 1 : prev + 1);
    onViewerInteraction?.("like");
  };

  return (
    <div 
      ref={containerRef}
      className="relative aspect-video w-full bg-black rounded-2xl overflow-hidden group"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setShowControls(false)}
    >
      {/* Video/Stream Background */}
      <div className="absolute inset-0">
        <img 
          src={thumbnail} 
          alt={title}
          className="w-full h-full object-cover"
        />
        {/* Animated overlay for live effect */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
        
        {/* Scanline effect */}
        <div className="absolute inset-0 pointer-events-none opacity-10">
          <div className="w-full h-full" style={{
            backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.3) 2px, rgba(0,0,0,0.3) 4px)'
          }} />
        </div>
      </div>

      {/* Live Indicator */}
      {isLive && (
        <motion.div 
          className="absolute top-4 left-4 z-20"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
        >
          <Badge className="bg-red-500 text-white gap-2 px-3 py-1.5 text-sm font-bold animate-pulse">
            <Radio className="h-4 w-4" />
            EN VIVO
          </Badge>
        </motion.div>
      )}

      {/* Viewer Count */}
      <motion.div 
        className="absolute top-4 right-4 z-20"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
      >
        <div className="glass-epic rounded-full px-4 py-2 flex items-center gap-2">
          <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
          <span className="text-white font-bold">{viewers.toLocaleString()}</span>
          <span className="text-white/70 text-sm">viendo</span>
        </div>
      </motion.div>

      {/* Floating Hearts Animation */}
      <FloatingHearts liked={liked} />

      {/* Center Play Button */}
      <AnimatePresence>
        {!isPlaying && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => setIsPlaying(true)}
            className="absolute inset-0 flex items-center justify-center z-10"
          >
            <motion.div 
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-20 h-20 rounded-full bg-primary/90 flex items-center justify-center backdrop-blur-xl"
              style={{ boxShadow: '0 0 60px rgba(var(--primary), 0.5)' }}
            >
              <Play className="h-10 w-10 text-primary-foreground ml-1" />
            </motion.div>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Controls Overlay */}
      <AnimatePresence>
        {showControls && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-20"
          >
            {/* Top Gradient */}
            <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-black/70 to-transparent" />
            
            {/* Bottom Controls */}
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 to-transparent">
              {/* Progress Bar */}
              <div className="mb-4">
                <div className="h-1 bg-white/20 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-gradient-to-r from-primary to-accent"
                    animate={{ width: ["0%", "100%"] }}
                    transition={{ duration: 60, repeat: Infinity }}
                  />
                </div>
              </div>

              {/* Control Buttons */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {/* Play/Pause */}
                  <Button 
                    variant="ghost" 
                    size="icon"
                    className="text-white hover:bg-white/20"
                    onClick={() => setIsPlaying(!isPlaying)}
                  >
                    {isPlaying ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6" />}
                  </Button>

                  {/* Volume */}
                  <div className="flex items-center gap-2 group/volume">
                    <Button 
                      variant="ghost" 
                      size="icon"
                      className="text-white hover:bg-white/20"
                      onClick={() => setIsMuted(!isMuted)}
                    >
                      {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
                    </Button>
                    <div className="w-0 overflow-hidden group-hover/volume:w-24 transition-all duration-300">
                      <Slider
                        value={[isMuted ? 0 : volume]}
                        max={100}
                        step={1}
                        onValueChange={(val) => {
                          setVolume(val[0]);
                          setIsMuted(val[0] === 0);
                        }}
                        className="w-20"
                      />
                    </div>
                  </div>

                  {/* Stream Info */}
                  <div className="text-white ml-4">
                    <p className="font-bold text-sm">{streamer}</p>
                    <p className="text-xs text-white/70">{title}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {/* Like Button */}
                  <motion.button
                    whileTap={{ scale: 1.3 }}
                    onClick={handleLike}
                    className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                  >
                    <Heart 
                      className={`h-5 w-5 transition-colors ${liked ? 'fill-red-500 text-red-500' : 'text-white'}`} 
                    />
                    <span className="text-white text-sm font-medium">{likeCount.toLocaleString()}</span>
                  </motion.button>

                  {/* Share */}
                  <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
                    <Share2 className="h-5 w-5" />
                  </Button>

                  {/* Settings */}
                  <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
                    <Settings className="h-5 w-5" />
                  </Button>

                  {/* Fullscreen */}
                  <Button 
                    variant="ghost" 
                    size="icon"
                    className="text-white hover:bg-white/20"
                    onClick={toggleFullscreen}
                  >
                    {isFullscreen ? <Minimize2 className="h-5 w-5" /> : <Maximize2 className="h-5 w-5" />}
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Floating Hearts Component
const FloatingHearts = ({ liked }: { liked: boolean }) => {
  const [hearts, setHearts] = useState<{ id: number; x: number }[]>([]);

  useEffect(() => {
    if (liked) {
      const newHearts = Array.from({ length: 5 }, (_, i) => ({
        id: Date.now() + i,
        x: Math.random() * 100,
      }));
      setHearts(prev => [...prev, ...newHearts]);
      
      setTimeout(() => {
        setHearts(prev => prev.filter(h => !newHearts.find(nh => nh.id === h.id)));
      }, 2000);
    }
  }, [liked]);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <AnimatePresence>
        {hearts.map((heart) => (
          <motion.div
            key={heart.id}
            initial={{ 
              opacity: 1, 
              y: "100%", 
              x: `${heart.x}%`,
              scale: 0.5
            }}
            animate={{ 
              opacity: 0, 
              y: "20%",
              scale: 1.5,
              rotate: Math.random() * 40 - 20
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="absolute bottom-0 text-4xl"
          >
            ❤️
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default StreamingPlayer;
