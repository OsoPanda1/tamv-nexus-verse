import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  User, 
  Mail, 
  MapPin, 
  Calendar, 
  Award,
  Settings,
  Share2,
  Image,
  Heart,
  MessageCircle,
  Sparkles
} from "lucide-react";
import isabellaAvatar from "@/assets/isabella-avatar.jpg";

const Profile = () => {
  const userStats = [
    { label: "Seguidores", value: "2.4K" },
    { label: "Siguiendo", value: "892" },
    { label: "Posts", value: "156" },
    { label: "DreamSpaces", value: "8" },
  ];

  const posts = [
    { id: 1, image: "https://images.unsplash.com/photo-1614854262340-ab1ca7d079c7?w=400&h=400&fit=crop", likes: 234, comments: 45 },
    { id: 2, image: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=400&h=400&fit=crop", likes: 189, comments: 32 },
    { id: 3, image: "https://images.unsplash.com/photo-1635322966219-b75ed372eb01?w=400&h=400&fit=crop", likes: 321, comments: 67 },
    { id: 4, image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=400&h=400&fit=crop", likes: 156, comments: 28 },
    { id: 5, image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=400&h=400&fit=crop", likes: 298, comments: 54 },
    { id: 6, image: "https://images.unsplash.com/photo-1633356122102-3fe601e05bd2?w=400&h=400&fit=crop", likes: 412, comments: 89 },
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Profile Header */}
        <Card className="glass-effect p-8 mb-6">
          <div className="flex flex-col md:flex-row gap-8">
            <div className="relative">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary to-secondary p-1 animate-glow">
                <img 
                  src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&h=200&fit=crop" 
                  alt="Profile" 
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
              <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center border-2 border-background">
                <Award className="h-5 w-5 text-white" />
              </div>
            </div>

            <div className="flex-1">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div>
                  <h1 className="text-3xl font-bold mb-1">Alex Quantum</h1>
                  <p className="text-muted-foreground">@alexquantum</p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Share2 className="h-4 w-4 mr-2" />
                    Compartir
                  </Button>
                  <Button size="sm">
                    <Settings className="h-4 w-4 mr-2" />
                    Editar
                  </Button>
                </div>
              </div>

              <p className="text-sm mb-4">
                Explorador digital del metaverso TAMV 🚀 | Creador de DreamSpaces | Miembro Celestial ✨
              </p>

              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  San Francisco, CA
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  Unido en Marzo 2024
                </div>
                <div className="flex items-center gap-1">
                  <Mail className="h-4 w-4" />
                  alex@tamv.online
                </div>
              </div>

              <div className="flex gap-2 mb-4">
                <Badge variant="secondary" className="bg-gradient-to-r from-primary to-secondary text-white">
                  <Sparkles className="h-3 w-3 mr-1" />
                  Celestial
                </Badge>
                <Badge variant="outline">Verificado</Badge>
                <Badge variant="outline">Creador</Badge>
              </div>

              <div className="grid grid-cols-4 gap-4">
                {userStats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <p className="text-2xl font-bold gradient-text">{stat.value}</p>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>

        {/* Isabella AI Integration */}
        <Card className="glass-effect p-6 mb-6 border-primary/30">
          <div className="flex items-center gap-4">
            <img 
              src={isabellaAvatar} 
              alt="Isabella AI" 
              className="w-16 h-16 rounded-full border-2 border-primary animate-glow"
            />
            <div className="flex-1">
              <h3 className="font-semibold mb-1">Isabella AI - Tu Gemelo Digital</h3>
              <p className="text-sm text-muted-foreground">
                Tu asistente personal está activa y monitoreando tu bienestar emocional
              </p>
            </div>
            <Button size="sm" className="bg-gradient-to-r from-primary to-secondary">
              Interactuar
            </Button>
          </div>
        </Card>

        {/* Content Tabs */}
        <Tabs defaultValue="posts" className="w-full">
          <TabsList className="w-full grid grid-cols-3 mb-6">
            <TabsTrigger value="posts">
              <Image className="h-4 w-4 mr-2" />
              Posts
            </TabsTrigger>
            <TabsTrigger value="dreamspaces">
              <Sparkles className="h-4 w-4 mr-2" />
              DreamSpaces
            </TabsTrigger>
            <TabsTrigger value="activity">
              <Heart className="h-4 w-4 mr-2" />
              Actividad
            </TabsTrigger>
          </TabsList>

          <TabsContent value="posts">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {posts.map((post) => (
                <Card 
                  key={post.id}
                  className="relative group cursor-pointer overflow-hidden aspect-square hover:shadow-cyber transition-all"
                >
                  <img 
                    src={post.image} 
                    alt={`Post ${post.id}`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-6 text-white">
                    <div className="flex items-center gap-2">
                      <Heart className="h-5 w-5" />
                      <span>{post.likes}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MessageCircle className="h-5 w-5" />
                      <span>{post.comments}</span>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="dreamspaces">
            <div className="text-center py-12">
              <Sparkles className="h-16 w-16 mx-auto mb-4 text-primary animate-glow" />
              <h3 className="text-xl font-semibold mb-2">Tus DreamSpaces</h3>
              <p className="text-muted-foreground mb-4">
                Espacios virtuales donde creas experiencias únicas
              </p>
              <Button className="bg-gradient-to-r from-primary to-secondary">
                Crear DreamSpace
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="activity">
            <div className="space-y-4">
              {[1, 2, 3].map((item) => (
                <Card key={item} className="glass-effect p-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                      <Heart className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm">
                        <span className="font-semibold">Maria Santos</span> le gustó tu post
                      </p>
                      <p className="text-xs text-muted-foreground">Hace 2 horas</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Profile;
