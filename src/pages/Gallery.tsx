import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Image as ImageIcon, 
  Upload,
  Search,
  Filter,
  Download,
  Share2,
  CheckCircle,
  Eye,
  Heart,
  Video,
  Music,
  File
} from "lucide-react";

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    { id: "all", label: "Todos", icon: ImageIcon },
    { id: "images", label: "Imágenes", icon: ImageIcon },
    { id: "videos", label: "Videos", icon: Video },
    { id: "audio", label: "Audio", icon: Music },
    { id: "documents", label: "Documentos", icon: File }
  ];

  const assets = [
    {
      id: 1,
      title: "DreamSpace Concept #1",
      type: "image",
      thumbnail: "https://images.unsplash.com/photo-1614854262340-ab1ca7d079c7?w=400&h=400&fit=crop",
      certified: true,
      likes: 234,
      views: 1250,
      date: "2024-03-15"
    },
    {
      id: 2,
      title: "Isabella AI Demo",
      type: "video",
      thumbnail: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=400&fit=crop",
      certified: true,
      likes: 189,
      views: 892,
      date: "2024-03-14"
    },
    {
      id: 3,
      title: "TAMV Presentation",
      type: "document",
      thumbnail: "https://images.unsplash.com/photo-1554224311-beee460201f0?w=400&h=400&fit=crop",
      certified: false,
      likes: 156,
      views: 456,
      date: "2024-03-13"
    },
    {
      id: 4,
      title: "Live Stream Recording",
      type: "video",
      thumbnail: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=400&fit=crop",
      certified: true,
      likes: 421,
      views: 2340,
      date: "2024-03-12"
    },
    {
      id: 5,
      title: "Profile Banner Design",
      type: "image",
      thumbnail: "https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=400&h=400&fit=crop",
      certified: true,
      likes: 298,
      views: 1120,
      date: "2024-03-11"
    },
    {
      id: 6,
      title: "Podcast Episode #12",
      type: "audio",
      thumbnail: "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=400&h=400&fit=crop",
      certified: false,
      likes: 167,
      views: 723,
      date: "2024-03-10"
    }
  ];

  const stats = [
    { label: "Total Assets", value: "156", icon: ImageIcon },
    { label: "Certificados", value: "89", icon: CheckCircle },
    { label: "Vistas Totales", value: "45.2K", icon: Eye },
    { label: "Almacenamiento", value: "4.2 GB", icon: File }
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Galería de <span className="gradient-text">Assets</span>
          </h1>
          <p className="text-xl text-muted-foreground">
            Tu biblioteca de contenido certificado y trazable
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <Card key={idx} className="glass-effect p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Actions Bar */}
        <Card className="glass-effect p-4 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input 
                placeholder="Buscar en tu galería..." 
                className="pl-10 bg-background/50"
              />
            </div>
            <Button variant="outline" className="gap-2">
              <Filter className="h-4 w-4" />
              Filtros
            </Button>
            <Button className="bg-gradient-to-r from-primary to-secondary gap-2">
              <Upload className="h-4 w-4" />
              Subir Asset
            </Button>
          </div>
        </Card>

        {/* Category Tabs */}
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="mb-6 w-full md:w-auto">
            {categories.map((cat) => {
              const Icon = cat.icon;
              return (
                <TabsTrigger 
                  key={cat.id} 
                  value={cat.id}
                  className="gap-2"
                >
                  <Icon className="h-4 w-4" />
                  {cat.label}
                </TabsTrigger>
              );
            })}
          </TabsList>

          <TabsContent value="all">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {assets.map((asset) => (
                <Card 
                  key={asset.id}
                  className="glass-effect overflow-hidden group cursor-pointer hover:shadow-cyber transition-all"
                >
                  <div className="relative aspect-square">
                    <img 
                      src={asset.thumbnail} 
                      alt={asset.title}
                      className="w-full h-full object-cover"
                    />
                    {asset.certified && (
                      <div className="absolute top-2 right-2">
                        <Badge className="bg-gradient-to-r from-primary to-secondary text-white gap-1">
                          <CheckCircle className="h-3 w-3" />
                          Certificado
                        </Badge>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                      <Button size="sm" variant="secondary">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="secondary">
                        <Download className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="secondary">
                        <Share2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  <div className="p-3">
                    <h3 className="font-semibold text-sm mb-2 line-clamp-1">{asset.title}</h3>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1">
                          <Heart className="h-3 w-3" />
                          {asset.likes}
                        </span>
                        <span className="flex items-center gap-1">
                          <Eye className="h-3 w-3" />
                          {asset.views}
                        </span>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {asset.type}
                      </Badge>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Similar content for other tabs */}
          <TabsContent value="images">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {assets.filter(a => a.type === "image").map((asset) => (
                <Card key={asset.id} className="glass-effect">
                  <img src={asset.thumbnail} alt={asset.title} className="w-full aspect-square object-cover" />
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="videos">
            <div className="text-center py-12">
              <Video className="h-16 w-16 mx-auto mb-4 text-primary" />
              <h3 className="text-xl font-semibold mb-2">Videos</h3>
              <p className="text-muted-foreground">
                Tus videos certificados aparecerán aquí
              </p>
            </div>
          </TabsContent>

          <TabsContent value="audio">
            <div className="text-center py-12">
              <Music className="h-16 w-16 mx-auto mb-4 text-primary" />
              <h3 className="text-xl font-semibold mb-2">Audio</h3>
              <p className="text-muted-foreground">
                Tus archivos de audio certificados aparecerán aquí
              </p>
            </div>
          </TabsContent>

          <TabsContent value="documents">
            <div className="text-center py-12">
              <File className="h-16 w-16 mx-auto mb-4 text-primary" />
              <h3 className="text-xl font-semibold mb-2">Documentos</h3>
              <p className="text-muted-foreground">
                Tus documentos certificados aparecerán aquí
              </p>
            </div>
          </TabsContent>
        </Tabs>

        {/* Certification Info */}
        <Card className="glass-effect p-8 mt-8 border-primary/30">
          <div className="text-center">
            <CheckCircle className="h-12 w-12 mx-auto mb-4 text-primary animate-glow" />
            <h2 className="text-2xl font-bold mb-2">Certificación de Assets</h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Todos tus assets pueden ser certificados en la blockchain TAMV para garantizar 
              autenticidad, trazabilidad y protección de derechos de autor
            </p>
            <Button className="bg-gradient-to-r from-primary to-secondary">
              Certificar Assets
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Gallery;
