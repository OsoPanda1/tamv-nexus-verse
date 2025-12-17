import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Radio, Play, Eye, Heart, Share2, Users, Search, 
  TrendingUp, Clock, Gift, Sparkles, Crown, Zap,
  Star, ChevronRight, ArrowLeft, MessageCircle
} from "lucide-react";
import { StreamingPlayer } from "@/components/live/StreamingPlayer";
import { LiveChat } from "@/components/live/LiveChat";
import { FloatingGifts, GiftExplosion } from "@/components/live/FloatingGifts";
import { GiftPanel } from "@/components/live/GiftPanel";
import { VirtualGift, GIFTS, Gift as GiftType } from "@/components/VirtualGift";
import { useTAMVCrums } from "@/hooks/useTAMVCrums";
import { toast } from "sonner";

interface Stream {
  id: number;
  title: string;
  streamer: string;
  avatar: string;
  thumbnail: string;
  viewers: number;
  category: string;
  isLive: boolean;
  duration: string;
  giftsReceived?: number;
  followers?: number;
}

const Lives = () => {
  const [selectedStream, setSelectedStream] = useState<Stream | null>(null);
  const [showGiftPanel, setShowGiftPanel] = useState(false);
  const [floatingGifts, setFloatingGifts] = useState<any[]>([]);
  const [explosionGift, setExplosionGift] = useState<GiftType | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const { logEvent } = useTAMVCrums();

  const liveStreams: Stream[] = [
    {
      id: 1,
      title: "🔥 Creando DreamSpaces: Tutorial Completo con IA",
      streamer: "Alex Quantum",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop",
      thumbnail: "https://images.unsplash.com/photo-1614854262340-ab1ca7d079c7?w=600&h=400&fit=crop",
      viewers: 12345,
      category: "Tutorial",
      isLive: true,
      duration: "2:34:12",
      giftsReceived: 1547,
      followers: 45000
    },
    {
      id: 2,
      title: "💜 Masterclass: Isabella AI Avanzado - Sesión 5",
      streamer: "Maria Santos",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
      thumbnail: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop",
      viewers: 8923,
      category: "Educación IA",
      isLive: true,
      duration: "1:15:30",
      giftsReceived: 892,
      followers: 32000
    },
    {
      id: 3,
      title: "🎮 TAMV Championship Finals - Gran Premio 10K TAU",
      streamer: "Carlos Gaming",
      avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&h=100&fit=crop",
      thumbnail: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&h=400&fit=crop",
      viewers: 34210,
      category: "Gaming",
      isLive: true,
      duration: "0:45:20",
      giftsReceived: 5234,
      followers: 125000
    },
    {
      id: 4,
      title: "🎵 Concierto Inmersivo XR - Música Cuántica",
      streamer: "Luna Nova",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop",
      thumbnail: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&h=400&fit=crop",
      viewers: 18750,
      category: "Música XR",
      isLive: true,
      duration: "1:02:45",
      giftsReceived: 3421,
      followers: 89000
    }
  ];

  const scheduledStreams = [
    {
      id: 5,
      title: "🚀 Q&A: Futuro de TAMV Online 2025",
      streamer: "TAMV Team",
      avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&h=100&fit=crop",
      thumbnail: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=600&h=400&fit=crop",
      scheduledFor: "Mañana 15:00",
      category: "Comunidad",
      expectedViewers: 50000
    },
    {
      id: 6,
      title: "💰 Workshop: Economía TAMV y TAU Tokens",
      streamer: "Emma Finance",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
      thumbnail: "https://images.unsplash.com/photo-1554224311-beee460201f0?w=600&h=400&fit=crop",
      scheduledFor: "Viernes 18:00",
      category: "Finanzas",
      expectedViewers: 25000
    }
  ];

  // Handle gift sending
  const handleSendGift = (gift: GiftType) => {
    // Add floating gift
    const newFloatingGift = {
      id: Date.now().toString(),
      gift,
      sender: "TÚ",
      x: Math.random() * 60 + 20,
      delay: 0
    };
    setFloatingGifts(prev => [...prev, newFloatingGift]);

    // Show explosion for premium gifts
    if (gift.cost >= 100) {
      setExplosionGift(gift);
    }

    // Log event
    logEvent({
      source: "app-web",
      category: "economy",
      event_type: "gift_sent",
      data: { 
        giftId: gift.id,
        giftName: gift.name, 
        cost: gift.cost,
        streamId: selectedStream?.id 
      }
    });

    toast.success(`¡Enviaste ${gift.name}!`, {
      description: `${gift.cost} TAU`,
      icon: gift.icon
    });

    // Remove floating gift after animation
    setTimeout(() => {
      setFloatingGifts(prev => prev.filter(g => g.id !== newFloatingGift.id));
    }, 4000);
  };

  // Simulate random gifts from other viewers
  useEffect(() => {
    if (!selectedStream) return;

    const names = ["StarPlayer", "NightOwl", "CosmicDust", "PixelMaster", "SynthWave"];
    
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        const randomGift = GIFTS[Math.floor(Math.random() * GIFTS.length)];
        const randomName = names[Math.floor(Math.random() * names.length)];
        
        const newFloatingGift = {
          id: Date.now().toString(),
          gift: randomGift,
          sender: randomName,
          x: Math.random() * 60 + 20,
          delay: 0
        };
        
        setFloatingGifts(prev => [...prev.slice(-10), newFloatingGift]);
        
        setTimeout(() => {
          setFloatingGifts(prev => prev.filter(g => g.id !== newFloatingGift.id));
        }, 4000);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [selectedStream]);

  // Stream View
  if (selectedStream) {
    return (
      <div className="min-h-screen bg-background">
        {/* Floating Gifts Layer */}
        <FloatingGifts gifts={floatingGifts} />
        
        {/* Gift Explosion */}
        <AnimatePresence>
          {explosionGift && (
            <GiftExplosion 
              gift={explosionGift} 
              onComplete={() => setExplosionGift(null)} 
            />
          )}
        </AnimatePresence>

        {/* Gift Panel */}
        <GiftPanel
          isOpen={showGiftPanel}
          onClose={() => setShowGiftPanel(false)}
          onSendGift={handleSendGift}
          userBalance={1500}
        />

        <div className="container mx-auto px-4 py-4">
          {/* Back Button */}
          <Button 
            variant="ghost" 
            className="mb-4 gap-2"
            onClick={() => setSelectedStream(null)}
          >
            <ArrowLeft className="h-4 w-4" />
            Volver a Lives
          </Button>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Main Stream Area */}
            <div className="lg:col-span-2 space-y-4">
              {/* Video Player */}
              <div className="relative">
                <StreamingPlayer
                  thumbnail={selectedStream.thumbnail}
                  title={selectedStream.title}
                  streamer={selectedStream.streamer}
                  viewers={selectedStream.viewers}
                  isLive={selectedStream.isLive}
                  onViewerInteraction={(type) => {
                    logEvent({
                      source: "app-web",
                      category: "user-action",
                      event_type: `stream_${type}`,
                      data: { streamId: selectedStream.id.toString() }
                    });
                  }}
                />
              </div>

              {/* Stream Info */}
              <Card className="glass-epic p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <motion.img 
                      src={selectedStream.avatar}
                      alt={selectedStream.streamer}
                      className="w-16 h-16 rounded-full border-4 border-primary ring-4 ring-primary/30"
                      whileHover={{ scale: 1.1 }}
                    />
                    <div>
                      <h1 className="text-2xl font-bold mb-1">{selectedStream.title}</h1>
                      <div className="flex items-center gap-3">
                        <span className="font-semibold text-lg">{selectedStream.streamer}</span>
                        <Badge className="bg-primary/20 text-primary">
                          <Crown className="h-3 w-3 mr-1" />
                          Creador Verificado
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Users className="h-4 w-4" />
                          {selectedStream.followers?.toLocaleString()} seguidores
                        </span>
                        <span className="flex items-center gap-1">
                          <Gift className="h-4 w-4 text-yellow-400" />
                          {selectedStream.giftsReceived?.toLocaleString()} regalos
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button variant="outline" className="gap-2">
                      <Heart className="h-4 w-4" />
                      Seguir
                    </Button>
                    <Button 
                      onClick={() => setShowGiftPanel(true)}
                      className="bg-gradient-to-r from-yellow-500 to-orange-500 gap-2"
                    >
                      <Gift className="h-4 w-4" />
                      Enviar Regalo
                    </Button>
                  </div>
                </div>
              </Card>

              {/* Quick Gifts Bar */}
              <Card className="glass-epic p-4">
                <div className="flex items-center gap-4 overflow-x-auto pb-2">
                  <span className="text-sm font-medium text-muted-foreground whitespace-nowrap">
                    Regalos rápidos:
                  </span>
                  {GIFTS.slice(0, 4).map((gift) => (
                    <motion.button
                      key={gift.id}
                      whileHover={{ scale: 1.1, y: -3 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => handleSendGift(gift)}
                      className="flex items-center gap-2 px-4 py-2 rounded-full bg-background/50 border border-border/50 hover:border-primary/50 transition-all whitespace-nowrap"
                    >
                      <span className="text-2xl">{gift.icon}</span>
                      <span className="text-sm font-medium">{gift.cost} TAU</span>
                    </motion.button>
                  ))}
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setShowGiftPanel(true)}
                    className="gap-1"
                  >
                    Ver todos
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </Card>
            </div>

            {/* Chat Sidebar */}
            <div className="lg:col-span-1 h-[calc(100vh-200px)]">
              <LiveChat
                streamId={selectedStream.id.toString()}
                onGiftClick={() => setShowGiftPanel(true)}
                onSendMessage={(msg) => {
                  logEvent({
                    source: "app-web",
                    category: "content",
                    event_type: "chat_message",
                    data: { streamId: selectedStream.id.toString(), message: msg }
                  });
                }}
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Main Lives Page
  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* Epic Header */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <motion.div
            className="inline-block mb-6"
            animate={{ 
              boxShadow: [
                "0 0 20px rgba(var(--primary), 0.3)",
                "0 0 60px rgba(var(--primary), 0.5)",
                "0 0 20px rgba(var(--primary), 0.3)"
              ]
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Badge className="text-lg px-6 py-2 bg-gradient-to-r from-red-500 to-orange-500 text-white">
              <Radio className="h-4 w-4 mr-2 animate-pulse" />
              EN VIVO AHORA
            </Badge>
          </motion.div>
          
          <h1 className="text-5xl md:text-7xl font-black mb-4">
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
              TAMV Lives
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Streaming de nueva generación con regalos virtuales, efectos XR y 
            experiencias inmersivas para creadores
          </p>

          {/* Stats */}
          <div className="flex justify-center gap-8 mt-8">
            {[
              { label: "Espectadores Activos", value: "73.5K", icon: Eye },
              { label: "Streamers en Vivo", value: "1,247", icon: Radio },
              { label: "Regalos Hoy", value: "125K TAU", icon: Gift }
            ].map((stat, i) => (
              <motion.div 
                key={i}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <stat.icon className="h-6 w-6 mx-auto mb-2 text-primary" />
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Search and Actions */}
        <Card className="glass-epic p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input 
                placeholder="Buscar streamers, categorías..." 
                className="pl-12 h-12 text-lg bg-background/50"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button className="h-12 px-8 bg-gradient-to-r from-primary to-accent gap-2 text-lg">
              <Radio className="h-5 w-5" />
              Iniciar tu Live
            </Button>
          </div>
        </Card>

        {/* Featured/Trending Section */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <TrendingUp className="h-6 w-6 text-primary" />
            <h2 className="text-3xl font-bold">Trending Ahora</h2>
            <Badge variant="outline" className="ml-auto">
              {liveStreams.length} en vivo
            </Badge>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {liveStreams.map((stream, index) => (
              <motion.div
                key={stream.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card 
                  className="glass-epic overflow-hidden cursor-pointer group"
                  onClick={() => setSelectedStream(stream)}
                >
                  <div className="relative">
                    <img 
                      src={stream.thumbnail} 
                      alt={stream.title}
                      className="w-full h-48 object-cover transition-transform group-hover:scale-105"
                    />
                    
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    
                    {/* Live Badge */}
                    <motion.div 
                      className="absolute top-3 left-3"
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    >
                      <Badge className="bg-red-500 text-white gap-1.5 px-3 py-1">
                        <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                        EN VIVO
                      </Badge>
                    </motion.div>

                    {/* Duration */}
                    <Badge className="absolute top-3 right-3 bg-black/70 text-white">
                      {stream.duration}
                    </Badge>

                    {/* Viewer Count */}
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                      <div className="flex items-center gap-2 text-white">
                        <Eye className="h-4 w-4" />
                        <span className="font-bold">{stream.viewers.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center gap-1 text-yellow-400">
                        <Gift className="h-4 w-4" />
                        <span className="text-sm">{stream.giftsReceived?.toLocaleString()}</span>
                      </div>
                    </div>

                    {/* Hover Play Button */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center backdrop-blur-xl"
                      >
                        <Play className="h-8 w-8 text-white ml-1" />
                      </motion.div>
                    </div>
                  </div>

                  <div className="p-4">
                    <Badge variant="secondary" className="mb-2 text-xs">
                      {stream.category}
                    </Badge>
                    <h3 className="font-bold mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                      {stream.title}
                    </h3>
                    <div className="flex items-center gap-3">
                      <img 
                        src={stream.avatar}
                        alt={stream.streamer}
                        className="w-8 h-8 rounded-full border-2 border-primary"
                      />
                      <div>
                        <span className="text-sm font-medium">{stream.streamer}</span>
                        <p className="text-xs text-muted-foreground">
                          {stream.followers?.toLocaleString()} seguidores
                        </p>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Scheduled Section */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Clock className="h-6 w-6 text-primary" />
            <h2 className="text-3xl font-bold">Próximamente</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {scheduledStreams.map((stream) => (
              <Card 
                key={stream.id}
                className="glass-epic p-4 hover:shadow-cyber transition-all cursor-pointer"
              >
                <div className="flex gap-4">
                  <div className="relative w-40 h-28 rounded-xl overflow-hidden flex-shrink-0">
                    <img 
                      src={stream.thumbnail}
                      alt={stream.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <Clock className="h-8 w-8 text-white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <Badge variant="secondary" className="mb-2 text-xs">
                      {stream.category}
                    </Badge>
                    <h3 className="font-bold mb-2">{stream.title}</h3>
                    <div className="flex items-center gap-2 mb-2">
                      <img 
                        src={stream.avatar}
                        alt={stream.streamer}
                        className="w-6 h-6 rounded-full"
                      />
                      <span className="text-sm text-muted-foreground">{stream.streamer}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-primary">
                        <Clock className="h-4 w-4" />
                        <span className="text-sm font-medium">{stream.scheduledFor}</span>
                      </div>
                      <Button size="sm" variant="outline">
                        <Sparkles className="h-4 w-4 mr-1" />
                        Recordar
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA Banner */}
        <Card className="glass-epic p-8 border-primary/30 bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10">
          <div className="text-center max-w-3xl mx-auto">
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="inline-block mb-4"
            >
              <Radio className="h-16 w-16 text-primary" />
            </motion.div>
            <h2 className="text-3xl font-bold mb-4">
              Conviértete en Creador TAMV
            </h2>
            <p className="text-muted-foreground mb-6">
              Streaming HD/4K, regalos virtuales, chat en tiempo real, monetización TAU,
              y herramientas profesionales para hacer crecer tu audiencia
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="bg-gradient-to-r from-primary to-accent gap-2">
                <Zap className="h-5 w-5" />
                Empezar a Streamear
              </Button>
              <Button size="lg" variant="outline" className="gap-2">
                <Star className="h-5 w-5" />
                Ver Beneficios
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Lives;
