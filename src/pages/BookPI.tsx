import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  BookOpen, 
  Shield,
  TrendingUp,
  Award,
  FileText,
  CheckCircle,
  AlertCircle,
  Clock,
  BarChart3,
  Users
} from "lucide-react";

const BookPI = () => {
  const piScore = 92;
  const piLevel = "Excelente";

  const metrics = [
    { label: "Integridad Emocional", value: 95, status: "excellent" },
    { label: "Cumplimiento Ético", value: 88, status: "good" },
    { label: "Transparencia", value: 94, status: "excellent" },
    { label: "Responsabilidad", value: 90, status: "good" }
  ];

  const events = [
    {
      id: 1,
      type: "positive",
      title: "Certificación completada",
      description: "Asset #482 certificado exitosamente",
      timestamp: "Hace 2 horas",
      impact: "+2"
    },
    {
      id: 2,
      type: "neutral",
      title: "Actualización de perfil",
      description: "Información biográfica actualizada",
      timestamp: "Hace 5 horas",
      impact: "0"
    },
    {
      id: 3,
      type: "positive",
      title: "Contribución comunitaria",
      description: "Participación en DreamSpace educativo",
      timestamp: "Ayer",
      impact: "+3"
    },
    {
      id: 4,
      type: "warning",
      title: "Revisión requerida",
      description: "Comentario reportado en chat grupal",
      timestamp: "Hace 2 días",
      impact: "-1"
    }
  ];

  const badges = [
    { name: "Pionero", description: "Usuario temprano de TAMV", icon: "🚀", earned: true },
    { name: "Creador Activo", description: "100+ assets certificados", icon: "🎨", earned: true },
    { name: "Mentor", description: "Ayudó a 50+ usuarios", icon: "👥", earned: true },
    { name: "Innovador", description: "Primera DreamSpace XR", icon: "✨", earned: false },
    { name: "Líder Comunitario", description: "Grupo con 1000+ miembros", icon: "👑", earned: false },
    { name: "Guardián", description: "100% cumplimiento PI", icon: "🛡️", earned: false }
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <BookOpen className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold">Book PI</h1>
              <p className="text-muted-foreground">Libro del Principio de Integridad Personal</p>
            </div>
          </div>
        </div>

        {/* PI Score Overview */}
        <Card className="glass-effect p-8 mb-8 border-primary/30">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-1 flex flex-col items-center justify-center">
              <div className="relative w-48 h-48">
                <svg className="transform -rotate-90 w-48 h-48">
                  <circle
                    cx="96"
                    cy="96"
                    r="88"
                    stroke="currentColor"
                    strokeWidth="12"
                    fill="transparent"
                    className="text-muted"
                  />
                  <circle
                    cx="96"
                    cy="96"
                    r="88"
                    stroke="url(#gradient)"
                    strokeWidth="12"
                    fill="transparent"
                    strokeDasharray={`${2 * Math.PI * 88}`}
                    strokeDashoffset={`${2 * Math.PI * 88 * (1 - piScore / 100)}`}
                    className="transition-all duration-1000"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="hsl(var(--primary))" />
                      <stop offset="100%" stopColor="hsl(var(--secondary))" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-5xl font-bold gradient-text">{piScore}</span>
                  <span className="text-sm text-muted-foreground">PI Score</span>
                </div>
              </div>
              <Badge className="mt-4 bg-gradient-to-r from-primary to-secondary text-white text-lg px-4 py-1">
                {piLevel}
              </Badge>
            </div>

            <div className="md:col-span-2">
              <h3 className="text-xl font-semibold mb-6">Métricas de Integridad</h3>
              <div className="space-y-4">
                {metrics.map((metric, idx) => (
                  <div key={idx}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">{metric.label}</span>
                      <span className="text-sm font-bold">{metric.value}%</span>
                    </div>
                    <Progress value={metric.value} className="h-2" />
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 rounded-lg bg-primary/10 border border-primary/20">
                <p className="text-sm">
                  <Shield className="inline h-4 w-4 mr-2" />
                  Tu PI Score te coloca en el <strong>top 5%</strong> de usuarios TAMV. 
                  Continúa manteniendo estos estándares para acceder a beneficios exclusivos.
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Main Content */}
        <Tabs defaultValue="timeline" className="w-full">
          <TabsList className="mb-6">
            <TabsTrigger value="timeline">Línea de Tiempo</TabsTrigger>
            <TabsTrigger value="badges">Insignias</TabsTrigger>
            <TabsTrigger value="reports">Reportes</TabsTrigger>
            <TabsTrigger value="certification">Certificación</TabsTrigger>
          </TabsList>

          {/* Timeline Tab */}
          <TabsContent value="timeline">
            <div className="space-y-4">
              {events.map((event) => (
                <Card key={event.id} className="glass-effect p-6">
                  <div className="flex items-start gap-4">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      event.type === "positive" 
                        ? "bg-green-500/20 text-green-500" 
                        : event.type === "warning"
                        ? "bg-yellow-500/20 text-yellow-500"
                        : "bg-blue-500/20 text-blue-500"
                    }`}>
                      {event.type === "positive" ? (
                        <CheckCircle className="h-5 w-5" />
                      ) : event.type === "warning" ? (
                        <AlertCircle className="h-5 w-5" />
                      ) : (
                        <FileText className="h-5 w-5" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-semibold">{event.title}</h3>
                        <Badge variant={
                          event.type === "positive" ? "default" :
                          event.type === "warning" ? "destructive" : "secondary"
                        }>
                          Impacto PI: {event.impact}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{event.description}</p>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        {event.timestamp}
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Badges Tab */}
          <TabsContent value="badges">
            <div className="grid md:grid-cols-3 gap-6">
              {badges.map((badge, idx) => (
                <Card 
                  key={idx}
                  className={`glass-effect p-6 ${
                    badge.earned 
                      ? "border-primary/30 shadow-cyber" 
                      : "opacity-50"
                  }`}
                >
                  <div className="text-center">
                    <div className="text-5xl mb-4">{badge.icon}</div>
                    <h3 className="font-bold mb-2 flex items-center justify-center gap-2">
                      {badge.name}
                      {badge.earned && <CheckCircle className="h-4 w-4 text-primary" />}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4">{badge.description}</p>
                    {badge.earned ? (
                      <Badge className="bg-gradient-to-r from-primary to-secondary text-white">
                        Desbloqueado
                      </Badge>
                    ) : (
                      <Badge variant="outline">Bloqueado</Badge>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Reports Tab */}
          <TabsContent value="reports">
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="glass-effect p-6">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-primary" />
                  Evolución PI (últimos 30 días)
                </h3>
                <div className="h-64 flex items-center justify-center border border-border/50 rounded-lg">
                  <p className="text-muted-foreground">Gráfico de evolución temporal</p>
                </div>
              </Card>

              <Card className="glass-effect p-6">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  Comparativa Comunitaria
                </h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Tu Posición</span>
                      <span className="font-bold">Top 5%</span>
                    </div>
                    <Progress value={95} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Promedio TAMV</span>
                      <span className="font-bold">74%</span>
                    </div>
                    <Progress value={74} className="h-2" />
                  </div>
                  <div className="p-4 bg-primary/10 rounded-lg border border-primary/20 mt-4">
                    <p className="text-sm">
                      Estás <strong>18 puntos</strong> por encima del promedio de la comunidad
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </TabsContent>

          {/* Certification Tab */}
          <TabsContent value="certification">
            <Card className="glass-effect p-12 text-center">
              <Award className="h-20 w-20 mx-auto mb-6 text-primary animate-glow" />
              <h2 className="text-3xl font-bold mb-4">Certificación PI Institucional</h2>
              <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                Obtén tu certificación oficial PI reconocida por instituciones, academias y empresas.
                Tu PI Score de <strong>{piScore}</strong> te califica para certificación de nivel Elite.
              </p>
              <div className="flex gap-4 justify-center mb-8">
                <div className="text-center">
                  <CheckCircle className="h-8 w-8 mx-auto mb-2 text-green-500" />
                  <p className="text-sm">Score Mínimo: 85</p>
                </div>
                <div className="text-center">
                  <CheckCircle className="h-8 w-8 mx-auto mb-2 text-green-500" />
                  <p className="text-sm">Historial: 90 días</p>
                </div>
                <div className="text-center">
                  <CheckCircle className="h-8 w-8 mx-auto mb-2 text-green-500" />
                  <p className="text-sm">Verificación: Completa</p>
                </div>
              </div>
              <Button size="lg" className="bg-gradient-to-r from-primary to-secondary">
                Solicitar Certificación
              </Button>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Info Banner */}
        <Card className="glass-effect p-6 mt-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center flex-shrink-0">
              <Users className="h-6 w-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold mb-1">¿Qué es el Principio de Integridad (PI)?</h3>
              <p className="text-sm text-muted-foreground">
                El PI es un sistema de medición holístico que evalúa tu comportamiento, ética, 
                transparencia y contribución a la comunidad TAMV de manera auditable y justa.
              </p>
            </div>
            <Button variant="outline">
              Aprender Más
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default BookPI;
