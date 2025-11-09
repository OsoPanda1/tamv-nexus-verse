import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  AlertTriangle, 
  Shield,
  Activity,
  TrendingUp,
  CheckCircle,
  XCircle,
  Clock,
  FileText,
  BarChart3,
  Users
} from "lucide-react";

const CrisisMonitor = () => {
  const systemStatus = {
    overall: "healthy",
    uptime: 99.9,
    activeAlerts: 2,
    resolvedToday: 18
  };

  const alerts = [
    {
      id: 1,
      level: "warning",
      title: "Alto tráfico en DreamSpace #482",
      description: "Uso de recursos por encima del 80%",
      time: "Hace 15 min",
      status: "investigating"
    },
    {
      id: 2,
      level: "info",
      title: "Actualización programada",
      description: "Mantenimiento Isabella AI - 02:00 AM",
      time: "En 6 horas",
      status: "scheduled"
    }
  ];

  const metrics = [
    { label: "Integridad del Sistema", value: 98, status: "excellent" },
    { label: "Cumplimiento PI", value: 95, status: "good" },
    { label: "Satisfacción Usuarios", value: 92, status: "good" },
    { label: "Tasa de Resolución", value: 99, status: "excellent" }
  ];

  const incidents = [
    {
      id: 1,
      title: "Pico de latencia en región EU-West",
      severity: "medium",
      status: "resolved",
      time: "Hace 2 horas",
      duration: "45 min",
      affected: "1.2K usuarios"
    },
    {
      id: 2,
      title: "Mantenimiento programado completado",
      severity: "low",
      status: "completed",
      time: "Hace 5 horas",
      duration: "30 min",
      affected: "Ninguno"
    },
    {
      id: 3,
      title: "Actualización de seguridad aplicada",
      severity: "low",
      status: "completed",
      time: "Ayer",
      duration: "15 min",
      affected: "Ninguno"
    }
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <Shield className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold">Crisis Monitor</h1>
              <p className="text-muted-foreground">Sistema de monitoreo institucional en tiempo real</p>
            </div>
          </div>
        </div>

        {/* Status Overview */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card className="glass-effect p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Estado General</span>
              <CheckCircle className="h-5 w-5 text-green-500" />
            </div>
            <p className="text-2xl font-bold">Operativo</p>
            <p className="text-xs text-muted-foreground mt-1">Todos los sistemas OK</p>
          </Card>

          <Card className="glass-effect p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Uptime</span>
              <Activity className="h-5 w-5 text-primary" />
            </div>
            <p className="text-2xl font-bold">{systemStatus.uptime}%</p>
            <Progress value={systemStatus.uptime} className="mt-2 h-1" />
          </Card>

          <Card className="glass-effect p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Alertas Activas</span>
              <AlertTriangle className="h-5 w-5 text-yellow-500" />
            </div>
            <p className="text-2xl font-bold">{systemStatus.activeAlerts}</p>
            <p className="text-xs text-muted-foreground mt-1">Baja prioridad</p>
          </Card>

          <Card className="glass-effect p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Resueltos Hoy</span>
              <TrendingUp className="h-5 w-5 text-green-500" />
            </div>
            <p className="text-2xl font-bold">{systemStatus.resolvedToday}</p>
            <p className="text-xs text-muted-foreground mt-1">+12% vs ayer</p>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="alerts" className="w-full">
          <TabsList className="mb-6">
            <TabsTrigger value="alerts">Alertas Activas</TabsTrigger>
            <TabsTrigger value="metrics">Métricas PI</TabsTrigger>
            <TabsTrigger value="incidents">Historial</TabsTrigger>
            <TabsTrigger value="audit">Auditoría</TabsTrigger>
          </TabsList>

          {/* Alerts Tab */}
          <TabsContent value="alerts">
            <div className="space-y-4">
              {alerts.map((alert) => (
                <Card key={alert.id} className="glass-effect p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex gap-4 flex-1">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        alert.level === "warning" 
                          ? "bg-yellow-500/20 text-yellow-500" 
                          : "bg-blue-500/20 text-blue-500"
                      }`}>
                        <AlertTriangle className="h-5 w-5" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold">{alert.title}</h3>
                          <Badge variant={alert.level === "warning" ? "destructive" : "secondary"}>
                            {alert.level === "warning" ? "Advertencia" : "Info"}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{alert.description}</p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {alert.time}
                          </span>
                          <Badge variant="outline" className="text-xs">
                            {alert.status === "investigating" ? "Investigando" : "Programado"}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      Ver Detalles
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Metrics Tab */}
          <TabsContent value="metrics">
            <div className="grid md:grid-cols-2 gap-6">
              {metrics.map((metric, idx) => (
                <Card key={idx} className="glass-effect p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold">{metric.label}</h3>
                    <Badge className={
                      metric.status === "excellent" 
                        ? "bg-green-500/20 text-green-500 border-0" 
                        : "bg-blue-500/20 text-blue-500 border-0"
                    }>
                      {metric.status === "excellent" ? "Excelente" : "Bueno"}
                    </Badge>
                  </div>
                  <div className="mb-2">
                    <span className="text-3xl font-bold">{metric.value}%</span>
                  </div>
                  <Progress value={metric.value} className="h-2 mb-2" />
                  <p className="text-xs text-muted-foreground">
                    Por encima del objetivo institucional
                  </p>
                </Card>
              ))}
            </div>

            <Card className="glass-effect p-6 mt-6">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-primary" />
                Tendencias del Sistema
              </h3>
              <div className="h-64 flex items-center justify-center border border-border/50 rounded-lg">
                <p className="text-muted-foreground">Gráfico de métricas en tiempo real</p>
              </div>
            </Card>
          </TabsContent>

          {/* Incidents Tab */}
          <TabsContent value="incidents">
            <div className="space-y-4">
              {incidents.map((incident) => (
                <Card key={incident.id} className="glass-effect p-6">
                  <div className="flex items-start gap-4">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      incident.status === "resolved" 
                        ? "bg-green-500/20 text-green-500" 
                        : "bg-blue-500/20 text-blue-500"
                    }`}>
                      {incident.status === "resolved" ? (
                        <CheckCircle className="h-5 w-5" />
                      ) : (
                        <Clock className="h-5 w-5" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-semibold">{incident.title}</h3>
                        <Badge variant={
                          incident.severity === "high" ? "destructive" : 
                          incident.severity === "medium" ? "default" : "secondary"
                        }>
                          {incident.severity === "high" ? "Alta" : 
                           incident.severity === "medium" ? "Media" : "Baja"}
                        </Badge>
                      </div>
                      <div className="grid grid-cols-3 gap-4 text-sm text-muted-foreground">
                        <div>
                          <span className="font-medium">Tiempo:</span> {incident.time}
                        </div>
                        <div>
                          <span className="font-medium">Duración:</span> {incident.duration}
                        </div>
                        <div>
                          <span className="font-medium">Afectados:</span> {incident.affected}
                        </div>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      <FileText className="h-4 w-4" />
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Audit Tab */}
          <TabsContent value="audit">
            <Card className="glass-effect p-8 text-center">
              <Shield className="h-16 w-16 mx-auto mb-4 text-primary animate-glow" />
              <h3 className="text-2xl font-bold mb-2">Panel de Auditoría Institucional</h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Acceso completo a logs, certificaciones, trazabilidad y cumplimiento normativo.
                Disponible para miembros Celestial y Empresarial.
              </p>
              <Button className="bg-gradient-to-r from-primary to-secondary">
                Solicitar Acceso
              </Button>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Support Banner */}
        <Card className="glass-effect p-8 mt-8 border-primary/30">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <Users className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Equipo de Soporte 24/7</h3>
                <p className="text-sm text-muted-foreground">
                  Nuestro equipo está disponible para asistencia inmediata
                </p>
              </div>
            </div>
            <Button variant="outline">
              Contactar Soporte
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default CrisisMonitor;
