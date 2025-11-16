import { useState, useEffect } from "react";
import { Music, Calendar, Users, Play, Clock } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface SensoryConcert {
  id: string;
  title: string;
  description: string;
  scheduled_at: string;
  duration_minutes: number;
  is_active: boolean;
  participants_count: number;
  sensory_profile: any;
  created_at: string;
}

export default function SensoryConcerts() {
  const [concerts, setConcerts] = useState<SensoryConcert[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadConcerts();
  }, []);

  const loadConcerts = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("sensory_concerts")
      .select("*")
      .order("scheduled_at", { ascending: false });

    if (error) {
      console.error("Error loading sensory concerts:", error);
      toast.error("Error al cargar conciertos sensoriales");
    } else {
      setConcerts(data || []);
    }
    setLoading(false);
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary via-pink-500 to-purple-500 bg-clip-text text-transparent">
            Conciertos Sensoriales KAOS™
          </h1>
          <p className="text-muted-foreground mt-2">
            Experiencias musicales multisensoriales e inmersivas
          </p>
        </div>
        <Music className="h-12 w-12 text-primary animate-pulse" />
      </div>

      {loading ? (
        <Card>
          <CardContent className="p-12 text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
            <p className="mt-4 text-muted-foreground">Cargando conciertos...</p>
          </CardContent>
        </Card>
      ) : concerts.length === 0 ? (
        <Card className="border-2 border-dashed">
          <CardContent className="p-12 text-center">
            <Music className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">No hay conciertos programados</h3>
            <p className="text-muted-foreground mb-4">
              Los conciertos sensoriales KAOS™ aparecerán aquí
            </p>
            <Button>Crear Concierto Sensorial</Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {concerts.map((concert) => (
            <Card
              key={concert.id}
              className={`overflow-hidden transition-all duration-300 hover:shadow-2xl ${
                concert.is_active
                  ? "border-primary shadow-lg shadow-primary/20 animate-pulse"
                  : ""
              }`}
            >
              <CardHeader className="bg-gradient-to-r from-primary/10 via-purple-500/10 to-pink-500/10">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="flex items-center gap-2 text-xl">
                      <Music className="h-6 w-6 text-primary" />
                      {concert.title}
                    </CardTitle>
                    <CardDescription className="mt-2 text-base">
                      {concert.description}
                    </CardDescription>
                  </div>
                  {concert.is_active && (
                    <Badge className="bg-primary animate-pulse">
                      <Play className="h-3 w-3 mr-1" />
                      EN VIVO
                    </Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-4 pt-6">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="font-medium">
                        {concert.scheduled_at
                          ? new Date(concert.scheduled_at).toLocaleDateString()
                          : "Por confirmar"}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {concert.scheduled_at
                          ? new Date(concert.scheduled_at).toLocaleTimeString()
                          : ""}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="font-medium">{concert.duration_minutes} min</p>
                      <p className="text-xs text-muted-foreground">Duración</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="font-medium">{concert.participants_count || 0}</p>
                      <p className="text-xs text-muted-foreground">Participantes</p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <Button className="w-full" variant={concert.is_active ? "default" : "outline"}>
                    {concert.is_active ? (
                      <>
                        <Play className="h-4 w-4 mr-2" />
                        Unirse Ahora
                      </>
                    ) : (
                      "Registrarse"
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Card className="bg-gradient-to-r from-primary/5 via-purple-500/5 to-pink-500/5 border-primary/20">
        <CardHeader>
          <CardTitle>¿Qué son los Conciertos Sensoriales KAOS™?</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <p className="text-sm text-muted-foreground">
            Experiencias musicales inmersivas que combinan:
          </p>
          <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1 ml-4">
            <li>Audio espacial 3D en tiempo real</li>
            <li>Visualizaciones reactivas a emociones</li>
            <li>Interacción multisensorial con Isabella AI</li>
            <li>Espacios XR compartidos y co-creación musical</li>
            <li>Análisis emocional EOCT™ en vivo</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
