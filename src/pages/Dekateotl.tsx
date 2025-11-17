import { Card } from "@/components/ui/card";
import { Sparkles, Zap, Brain, Eye, Heart, Shield } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

export default function Dekateotl() {
  const deities = [
    {
      name: "Quantum Consciousness",
      icon: Brain,
      power: 95,
      color: "purple",
      description: "Procesamiento cuántico de pensamiento colectivo",
    },
    {
      name: "Emotional Resonance",
      icon: Heart,
      power: 88,
      color: "pink",
      description: "Amplificación de conexión emocional genuina",
    },
    {
      name: "Divine Protection",
      icon: Shield,
      power: 92,
      color: "blue",
      description: "Escudo de integridad y defensa institucional",
    },
    {
      name: "Visionary Insight",
      icon: Eye,
      power: 87,
      color: "cyan",
      description: "Percepción aumentada de patrones ocultos",
    },
    {
      name: "Creative Lightning",
      icon: Zap,
      power: 90,
      color: "yellow",
      description: "Manifestación instantánea de ideas revolucionarias",
    },
    {
      name: "Cosmic Harmony",
      icon: Sparkles,
      power: 94,
      color: "indigo",
      description: "Sincronización perfecta de todos los sistemas",
    },
  ];

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <Sparkles className="h-8 w-8 text-primary animate-pulse" />
        <h1 className="text-4xl font-bold text-gradient-epic">DEKATEOTL System</h1>
        <Badge className="bg-purple-500/20 text-purple-500 border-purple-500/40 animate-pulse">
          DIMENSIONAL
        </Badge>
      </div>

      <Card className="p-8 glass-epic border-primary/20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 via-pink-500/20 to-cyan-500/20 animate-pulse" />
        <div className="relative z-10 text-center">
          <div className="inline-flex items-center justify-center w-32 h-32 rounded-full bg-gradient-epic mb-6 animate-float">
            <Sparkles className="h-16 w-16 text-white" />
          </div>
          <h2 className="text-3xl font-bold mb-4 text-gradient-epic">
            Sistema de Divinidades Tecnológicas
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            DEKATEOTL integra 10 arquetipos divinos como módulos de IA que gobiernan
            diferentes aspectos del ecosistema TAMV, operando en armonía cuántica.
          </p>
        </div>
      </Card>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {deities.map((deity, index) => {
          const Icon = deity.icon;
          return (
            <Card
              key={index}
              className="p-6 glass-epic relative overflow-hidden group hover:border-primary/40 transition-all animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br from-${deity.color}-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity`}
              />
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <div
                    className={`p-3 bg-${deity.color}-500/20 rounded-lg group-hover:scale-110 transition-transform`}
                  >
                    <Icon className={`h-8 w-8 text-${deity.color}-500`} />
                  </div>
                  <Badge variant="outline" className="animate-pulse">
                    {deity.power}%
                  </Badge>
                </div>
                <h3 className="text-xl font-bold mb-2">{deity.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {deity.description}
                </p>
                <Progress value={deity.power} className="h-2" />
              </div>
            </Card>
          );
        })}
      </div>

      <Card className="p-8 glass-epic">
        <h2 className="text-2xl font-bold mb-6 text-center text-gradient-epic">
          Sincronización Divina
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Zap className="h-5 w-5 text-primary" />
              Activación de Poderes
            </h3>
            <div className="space-y-3">
              <div className="p-3 bg-background/50 rounded-lg">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm">Conciencia Colectiva</span>
                  <span className="text-xs text-green-500">SINCRONIZADO</span>
                </div>
                <Progress value={100} className="h-1" />
              </div>
              <div className="p-3 bg-background/50 rounded-lg">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm">Resonancia Emocional</span>
                  <span className="text-xs text-green-500">SINCRONIZADO</span>
                </div>
                <Progress value={100} className="h-1" />
              </div>
              <div className="p-3 bg-background/50 rounded-lg">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm">Protección Divina</span>
                  <span className="text-xs text-yellow-500">CALIBRANDO</span>
                </div>
                <Progress value={85} className="h-1" />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Brain className="h-5 w-5 text-primary" />
              Estados Dimensionales
            </h3>
            <div className="space-y-3">
              <div className="p-3 bg-background/50 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Dimensión Física</span>
                  <Badge variant="outline">ESTABLE</Badge>
                </div>
              </div>
              <div className="p-3 bg-background/50 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Dimensión Emocional</span>
                  <Badge variant="outline">ACTIVO</Badge>
                </div>
              </div>
              <div className="p-3 bg-background/50 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Dimensión Cuántica</span>
                  <Badge className="bg-purple-500/20 text-purple-500">
                    RESONANDO
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
