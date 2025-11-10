import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useState } from "react";
import XRViewer from "@/components/XRViewer";
import { 
  Sparkles, 
  Search, 
  Plus,
  Users,
  Eye,
  Star,
  TrendingUp,
  Filter,
  Maximize
} from "lucide-react";

const DreamSpaces = () => {
  const [selectedSpace, setSelectedSpace] = useState<string | null>(null);
  const spaces = [
    {
      id: 1,
      title: "Cyber Lounge",
      description: "Espacio de networking para profesionales tech",
      image: "https://images.unsplash.com/photo-1614854262340-ab1ca7d079c7?w=600&h=400&fit=crop",
      users: 1234,
      rating: 4.8,
      category: "Networking",
      featured: true
    },
    {
      id: 2,
      title: "Zen Garden XR",
      description: "Meditación y mindfulness en realidad extendida",
      image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&h=400&fit=crop",
      users: 892,
      rating: 4.9,
      category: "Bienestar",
      featured: true
    },
    {
      id: 3,
      title: "Creative Studio",
      description: "Colaboración artística y diseño en tiempo real",
      image: "https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=600&h=400&fit=crop",
      users: 2156,
      rating: 4.7,
      category: "Creatividad",
      featured: false
    },
    {
      id: 4,
      title: "Gaming Arena",
      description: "Torneos y eventos de gaming multijugador",
      image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&h=400&fit=crop",
      users: 3421,
      rating: 4.6,
      category: "Gaming",
      featured: false
    },
    {
      id: 5,
      title: "Learning Hub",
      description: "Cursos interactivos y educación inmersiva",
      image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&h=400&fit=crop",
      users: 1567,
      rating: 4.8,
      category: "Educación",
      featured: false
    },
    {
      id: 6,
      title: "Business Summit",
      description: "Reuniones corporativas en entorno virtual",
      image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=600&h=400&fit=crop",
      users: 987,
      rating: 4.5,
      category: "Negocios",
      featured: false
    }
  ];

  const categories = ["Todos", "Networking", "Bienestar", "Creatividad", "Gaming", "Educación", "Negocios"];

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">DreamSpaces</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Espacios virtuales XR donde la imaginación se vuelve realidad
          </p>
        </div>

        {/* Search and Create */}
        <Card className="glass-effect p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input 
                placeholder="Buscar DreamSpaces..." 
                className="pl-10 bg-background/50"
              />
            </div>
            <Button variant="outline" className="gap-2">
              <Filter className="h-4 w-4" />
              Filtros
            </Button>
            <Button className="bg-gradient-to-r from-primary to-secondary gap-2">
              <Plus className="h-4 w-4" />
              Crear DreamSpace
            </Button>
          </div>
        </Card>

        {/* Categories */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {categories.map((category) => (
            <Button
              key={category}
              variant={category === "Todos" ? "default" : "outline"}
              size="sm"
              className="whitespace-nowrap"
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Featured Spaces */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="h-5 w-5 text-primary" />
            <h2 className="text-2xl font-bold">Espacios Destacados</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {spaces.filter(s => s.featured).map((space) => (
              <Card 
                key={space.id}
                className="glass-effect overflow-hidden hover:shadow-cyber transition-all group cursor-pointer"
              >
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={space.image} 
                    alt={space.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-gradient-to-r from-primary to-secondary text-white border-0">
                      <Star className="h-3 w-3 mr-1" />
                      Destacado
                    </Badge>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <Badge variant="secondary" className="mb-2">
                      {space.category}
                    </Badge>
                    <h3 className="text-xl font-bold mb-1">{space.title}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{space.description}</p>
                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        <span>{space.users.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 text-yellow-500" />
                        <span>{space.rating}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* All Spaces */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Explorar Todos</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {spaces.map((space) => (
              <Card 
                key={space.id}
                className="glass-effect overflow-hidden hover:shadow-cyber transition-all group cursor-pointer"
              >
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={space.image} 
                    alt={space.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Button 
                      size="sm" 
                      className="bg-gradient-to-r from-primary to-secondary"
                      onClick={() => setSelectedSpace(space.id.toString())}
                    >
                      <Maximize className="h-4 w-4 mr-2" />
                      Ver en XR
                    </Button>
                  </div>
                </div>
                <div className="p-4">
                  <Badge variant="secondary" className="mb-2 text-xs">
                    {space.category}
                  </Badge>
                  <h3 className="font-bold mb-1">{space.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                    {space.description}
                  </p>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Users className="h-4 w-4" />
                      <span>{space.users.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 text-yellow-500" />
                      <span>{space.rating}</span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Create Your Own CTA */}
        <Card className="glass-effect p-12 mt-12 text-center border-primary/30">
          <Sparkles className="h-16 w-16 mx-auto mb-4 text-primary animate-glow" />
          <h2 className="text-3xl font-bold mb-4">Crea Tu Propio DreamSpace</h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Diseña experiencias únicas con nuestras herramientas XR avanzadas. 
            Sin límites para tu creatividad.
          </p>
          <Button size="lg" className="bg-gradient-to-r from-primary to-secondary">
            <Plus className="h-5 w-5 mr-2" />
            Comenzar Ahora
          </Button>
        </Card>

        {/* XR Viewer Dialog */}
        <Dialog open={!!selectedSpace} onOpenChange={() => setSelectedSpace(null)}>
          <DialogContent className="max-w-5xl h-[80vh] p-6">
            <DialogHeader>
              <DialogTitle>Experiencia XR - {spaces.find(s => s.id.toString() === selectedSpace)?.title}</DialogTitle>
            </DialogHeader>
            <div className="flex-1 h-full">
              {selectedSpace && <XRViewer spaceId={selectedSpace} />}
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default DreamSpaces;
