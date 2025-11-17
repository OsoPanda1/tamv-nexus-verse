import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Shield, AlertTriangle, CheckCircle, Eye, Lock, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

export default function Sentinel() {
  const [threats, setThreats] = useState(0);
  const [blocked, setBlocked] = useState(0);
  const [security, setSecurity] = useState(97);

  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        setThreats((prev) => prev + 1);
        setBlocked((prev) => prev + 1);
      }
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const alerts = [
    {
      type: "blocked",
      severity: "high",
      message: "Intento de acceso no autorizado bloqueado",
      time: "Hace 2 min",
    },
    {
      type: "warning",
      severity: "medium",
      message: "Patrón de tráfico anómalo detectado",
      time: "Hace 5 min",
    },
    {
      type: "info",
      severity: "low",
      message: "Actualización de protocolos completada",
      time: "Hace 10 min",
    },
  ];

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <Shield className="h-8 w-8 text-primary animate-pulse" />
        <h1 className="text-4xl font-bold text-gradient-epic">Anubis Sentinel</h1>
        <Badge className="bg-green-500/20 text-green-500 border-green-500/40">
          ACTIVO
        </Badge>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="p-6 glass-epic border-green-500/20 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-transparent" />
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-green-500/20 rounded-lg">
                <CheckCircle className="h-6 w-6 text-green-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Nivel de Seguridad</p>
                <p className="text-3xl font-bold text-green-500">{security}%</p>
              </div>
            </div>
            <Progress value={security} className="h-2" />
          </div>
        </Card>

        <Card className="p-6 glass-epic border-red-500/20 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 to-transparent" />
          <div className="relative z-10">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-red-500/20 rounded-lg">
                <AlertTriangle className="h-6 w-6 text-red-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Amenazas Detectadas</p>
                <p className="text-3xl font-bold text-red-500">{threats}</p>
                <p className="text-xs text-muted-foreground">Últimas 24h</p>
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6 glass-epic border-blue-500/20 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent" />
          <div className="relative z-10">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-500/20 rounded-lg">
                <Shield className="h-6 w-6 text-blue-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Ataques Bloqueados</p>
                <p className="text-3xl font-bold text-blue-500">{blocked}</p>
                <p className="text-xs text-muted-foreground">Protección activa</p>
              </div>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-6 glass-epic">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <Eye className="h-6 w-6 text-primary" />
            Monitoreo en Tiempo Real
          </h2>
          <div className="space-y-3">
            {alerts.map((alert, index) => (
              <div
                key={index}
                className={`p-4 rounded-lg border ${
                  alert.severity === "high"
                    ? "bg-red-500/10 border-red-500/40"
                    : alert.severity === "medium"
                    ? "bg-yellow-500/10 border-yellow-500/40"
                    : "bg-blue-500/10 border-blue-500/40"
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      {alert.type === "blocked" ? (
                        <Shield className="h-4 w-4 text-red-500" />
                      ) : alert.type === "warning" ? (
                        <AlertTriangle className="h-4 w-4 text-yellow-500" />
                      ) : (
                        <CheckCircle className="h-4 w-4 text-blue-500" />
                      )}
                      <Badge
                        variant="outline"
                        className={
                          alert.severity === "high"
                            ? "border-red-500/40 text-red-500"
                            : alert.severity === "medium"
                            ? "border-yellow-500/40 text-yellow-500"
                            : "border-blue-500/40 text-blue-500"
                        }
                      >
                        {alert.severity.toUpperCase()}
                      </Badge>
                    </div>
                    <p className="font-medium mb-1">{alert.message}</p>
                    <p className="text-xs text-muted-foreground">{alert.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6 glass-epic">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <Lock className="h-6 w-6 text-primary" />
            Protocolos de Seguridad
          </h2>
          <div className="space-y-4">
            <div className="p-4 bg-background/50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium">Firewall Quantum</span>
                <Badge className="bg-green-500/20 text-green-500">ACTIVO</Badge>
              </div>
              <Progress value={100} className="h-2" />
            </div>
            <div className="p-4 bg-background/50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium">Detección de Intrusiones</span>
                <Badge className="bg-green-500/20 text-green-500">ACTIVO</Badge>
              </div>
              <Progress value={100} className="h-2" />
            </div>
            <div className="p-4 bg-background/50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium">Encriptación End-to-End</span>
                <Badge className="bg-green-500/20 text-green-500">ACTIVO</Badge>
              </div>
              <Progress value={100} className="h-2" />
            </div>
            <div className="p-4 bg-background/50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium">Análisis Comportamental AI</span>
                <Badge className="bg-green-500/20 text-green-500">ACTIVO</Badge>
              </div>
              <Progress value={98} className="h-2" />
            </div>
          </div>
        </Card>
      </div>

      <Card className="p-6 glass-epic">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Zap className="h-6 w-6 text-primary" />
            Acciones Rápidas
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-4">
          <Button className="bg-gradient-epic">
            <Shield className="h-4 w-4 mr-2" />
            Escaneo Completo
          </Button>
          <Button variant="outline">
            <Lock className="h-4 w-4 mr-2" />
            Bloquear IP
          </Button>
          <Button variant="outline">
            <Eye className="h-4 w-4 mr-2" />
            Ver Logs
          </Button>
          <Button variant="outline">
            <AlertTriangle className="h-4 w-4 mr-2" />
            Modo Crisis
          </Button>
        </div>
      </Card>
    </div>
  );
}
