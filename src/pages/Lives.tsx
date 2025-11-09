import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Radio, 
  Play,
  Eye,
  Heart,
  Share2,
  MessageCircle,
  Users,
  Search,
  TrendingUp,
  Clock
} from "lucide-react";

const Lives = () => {
  const liveStreams = [
    {
      id: 1,
      title: "Creando DreamSpaces: Tutorial Completo",
      streamer: "Alex Quantum",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop",
      thumbnail: "https://images.unsplash.com/photo-1614854262340-ab1ca7d079c7?w=600&h=400&fit=crop",
      viewers: 1234,
      category: "Tutorial",
      isLive: true,
      duration: "2:34:12"
    },
    {
      id: 2,
      title: "Masterclass: Isabella AI Avanzado",
      streamer: "Maria Santos",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
      thumbnail: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop",
      viewers: 892,
      category: "Educación",
      isLive: true,
      duration: "1:15:30"
    },
    {
      id: 3,
      title: "Gaming Tournament: TAMV Championship",
      streamer: "Carlos Gaming",
      avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&h=100&fit=crop",
      thumbnail: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&h=400&fit=crop",
      viewers: 3421,
      category: "Gaming",
      isLive: true,
      duration: "0:45:20"
    }
  ];

  const scheduledStreams = [
    {
      id: 4,
      title: "Q&A: Futuro de TAMV Online",
      streamer: "TAMV Team",
      avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&h=100&fit=crop",
      thumbnail: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=600&h=400&fit=crop",
      scheduledFor: "Mañana 15:00",
      category: "Comunidad"
    },
    {
      id: 5,
      title: "Workshop: Economía TAMV",
      streamer: "Emma Finance",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
      thumbnail: "https://images.unsplash.com/photo-1554224311-beee460201f0?w=600&h=400&fit=crop",
      scheduledFor: "Viernes 18:00",
      category: "Finanzas"
    }
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            TAMV <span className="gradient-text">Lives</span>
          </h1>
          <p className="text-xl text-muted-foreground">
            Streaming en vivo con monitoreo PI y experiencia institucional
          </p>
        </div>

        {/* Search and Filter */}
        <Card className="glass-effect p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input 
                placeholder="Buscar transmisiones..." 
                className="pl-10 bg-background/50"
              />
            </div>
            <Button className="bg-gradient-to-r from-primary to-secondary gap-2">
              <Radio className="h-4 w-4" />
              Iniciar Live
            </Button>
          </div>
        </Card>

        {/* Live Now Section */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
            <h2 className="text-2xl font-bold">En Vivo Ahora</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {liveStreams.map((stream) => (
              <Card 
                key={stream.id}
                className="glass-effect overflow-hidden hover:shadow-cyber transition-all group cursor-pointer"
              >
                <div className="relative">
                  <img 
                    src={stream.thumbnail} 
                    alt={stream.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-3 left-3">
                    <Badge className="bg-red-500 text-white gap-1 animate-pulse">
                      <Radio className="h-3 w-3" />
                      EN VIVO
                    </Badge>
                  </div>
                  <div className="absolute top-3 right-3">
                    <Badge className="bg-black/70 text-white">
                      {stream.duration}
                    </Badge>
                  </div>
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Button size="lg" className="bg-gradient-to-r from-primary to-secondary gap-2">
                      <Play className="h-5 w-5" />
                      Ver Ahora
                    </Button>
                  </div>
                  <div className="absolute bottom-3 left-3 right-3">
                    <div className="flex items-center gap-2 text-white">
                      <Eye className="h-4 w-4" />
                      <span className="font-semibold">{stream.viewers.toLocaleString()}</span>
                      <span className="text-sm">espectadores</span>
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <Badge variant="secondary" className="mb-2 text-xs">
                    {stream.category}
                  </Badge>
                  <h3 className="font-bold mb-2 line-clamp-2">{stream.title}</h3>
                  <div className="flex items-center gap-2">
                    <img 
                      src={stream.avatar} 
                      alt={stream.streamer}
                      className="w-8 h-8 rounded-full border-2 border-primary"
                    />
                    <span className="text-sm text-muted-foreground">{stream.streamer}</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Scheduled Streams */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-6">
            <Clock className="h-5 w-5 text-primary" />
            <h2 className="text-2xl font-bold">Próximamente</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {scheduledStreams.map((stream) => (
              <Card 
                key={stream.id}
                className="glass-effect overflow-hidden hover:shadow-cyber transition-all group cursor-pointer"
              >
                <div className="flex gap-4 p-4">
                  <div className="relative flex-shrink-0">
                    <img 
                      src={stream.thumbnail} 
                      alt={stream.title}
                      className="w-32 h-32 object-cover rounded-lg"
                    />
                    <div className="absolute inset-0 bg-black/50 rounded-lg flex items-center justify-center">
                      <Clock className="h-8 w-8 text-white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <Badge variant="secondary" className="mb-2 text-xs">
                      {stream.category}
                    </Badge>
                    <h3 className="font-bold mb-2">{stream.title}</h3>
                    <div className="flex items-center gap-2 mb-3">
                      <img 
                        src={stream.avatar} 
                        alt={stream.streamer}
                        className="w-6 h-6 rounded-full border border-primary"
                      />
                      <span className="text-sm text-muted-foreground">{stream.streamer}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-primary">
                      <Clock className="h-4 w-4" />
                      {stream.scheduledFor}
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    Recordar
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Features Banner */}
        <Card className="glass-effect p-8 border-primary/30">
          <div className="text-center">
            <Radio className="h-12 w-12 mx-auto mb-4 text-primary animate-glow" />
            <h2 className="text-2xl font-bold mb-2">Transmite con TAMV Lives</h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Streaming de alta calidad con monitoreo de integridad PI, análisis emocional en tiempo real, 
              y herramientas institucionales para una experiencia profesional
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <div className="flex items-center gap-2 text-sm">
                <Eye className="h-4 w-4 text-primary" />
                <span>HD/4K Quality</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Users className="h-4 w-4 text-primary" />
                <span>Multi-chat</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Heart className="h-4 w-4 text-primary" />
                <span>Monitoreo PI</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Share2 className="h-4 w-4 text-primary" />
                <span>Multi-plataforma</span>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Lives;
