import { useState, useEffect } from "react";
import { Radio, Users, Plus, Search } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface Channel {
  id: string;
  name: string;
  description: string;
  category: string;
  is_public: boolean;
  member_count: number;
  created_at: string;
}

export default function Channels() {
  const [channels, setChannels] = useState<Channel[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    loadChannels();
  }, []);

  const loadChannels = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("channels")
      .select("*")
      .order("member_count", { ascending: false });

    if (error) {
      console.error("Error loading channels:", error);
      toast.error("Error al cargar canales");
    } else {
      setChannels(data || []);
    }
    setLoading(false);
  };

  const filteredChannels = channels.filter(channel =>
    channel.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    channel.description?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-primary bg-clip-text text-transparent">
            Canales TAMV
          </h1>
          <p className="text-muted-foreground mt-2">
            Espacios de comunicación y conexión comunitaria
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Crear Canal
        </Button>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Buscar canales..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      {loading ? (
        <Card>
          <CardContent className="p-12 text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
            <p className="mt-4 text-muted-foreground">Cargando canales...</p>
          </CardContent>
        </Card>
      ) : filteredChannels.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <Radio className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">No hay canales disponibles</h3>
            <p className="text-muted-foreground mb-4">
              Crea el primer canal de la comunidad
            </p>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Crear Primer Canal
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredChannels.map((channel) => (
            <Card key={channel.id} className="hover:shadow-lg transition-all duration-300 hover:scale-105">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="flex items-center gap-2">
                      <Radio className="h-5 w-5 text-purple-500" />
                      {channel.name}
                    </CardTitle>
                    <CardDescription className="mt-2">
                      {channel.description}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <Badge variant="secondary" className="gap-1">
                    <Users className="h-3 w-3" />
                    {channel.member_count || 0} miembros
                  </Badge>
                  {channel.category && (
                    <Badge variant="outline">{channel.category}</Badge>
                  )}
                </div>
                <Button className="w-full" variant="outline">
                  Unirse al Canal
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
