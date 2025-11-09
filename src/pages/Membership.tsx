import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Check, 
  Sparkles, 
  Crown,
  Zap,
  Shield,
  Star,
  TrendingUp,
  Users,
  Infinity
} from "lucide-react";

const Membership = () => {
  const tiers = [
    {
      name: "Free",
      icon: Sparkles,
      price: 0,
      color: "from-gray-500 to-gray-600",
      description: "Perfecto para empezar tu viaje en TAMV",
      features: [
        "Perfil Universal básico",
        "1 DreamSpace personal",
        "Chat con hasta 5 contactos",
        "Isabella AI limitada (10 interacciones/día)",
        "Acceso a Lives públicos",
        "Galería básica (100MB)",
        "Comunidad TAMV"
      ],
      limitations: [
        "Sin acceso a Crisis Monitor",
        "Sin Book PI",
        "Sin certificación de assets"
      ]
    },
    {
      name: "Premium",
      icon: Crown,
      price: 19,
      color: "from-primary to-secondary",
      popular: true,
      description: "Para creadores y profesionales activos",
      features: [
        "Todo en Free",
        "Perfil Universal completo",
        "DreamSpaces ilimitados",
        "Chat ilimitado + grupos",
        "Isabella AI completa (ilimitado)",
        "Lives HD hasta 4K",
        "Galería extendida (10GB)",
        "Assets certificados",
        "Canales personalizados",
        "Análisis de audiencia",
        "Monetización básica",
        "Soporte prioritario"
      ],
      limitations: []
    },
    {
      name: "Celestial",
      icon: Star,
      price: 99,
      color: "from-yellow-500 to-orange-500",
      description: "Para instituciones y poder máximo",
      features: [
        "Todo en Premium",
        "API institucional completa",
        "Crisis Monitor avanzado",
        "Book PI institucional",
        "Isabella AI Enterprise",
        "Lives 8K + XR",
        "Galería ilimitada",
        "Certificación institucional",
        "Panel de gobernanza",
        "Auditoría completa",
        "Interoperabilidad IA",
        "Multi-cuenta institucional",
        "Soporte 24/7 dedicado",
        "Custom branding"
      ],
      limitations: []
    },
    {
      name: "Empresarial",
      icon: Shield,
      price: "Custom",
      color: "from-purple-500 to-pink-500",
      description: "Soluciones personalizadas para empresas",
      features: [
        "Todo en Celestial",
        "Infraestructura dedicada",
        "SLA garantizado 99.9%",
        "Integración sistemas legacy",
        "Compliance personalizado",
        "Training y onboarding",
        "Consultoría estratégica",
        "White-label disponible",
        "Account manager dedicado"
      ],
      limitations: [],
      isEnterprise: true
    }
  ];

  const comparisonFeatures = [
    {
      category: "Identidad Digital",
      features: [
        { name: "Perfil Universal", free: "Básico", premium: "Completo", celestial: "Institucional", enterprise: "Custom" },
        { name: "Isabella AI", free: "10/día", premium: "Ilimitado", celestial: "Enterprise", enterprise: "Custom AI" },
        { name: "Avatares", free: "1", premium: "5", celestial: "Ilimitado", enterprise: "Ilimitado" }
      ]
    },
    {
      category: "Espacios & Comunidad",
      features: [
        { name: "DreamSpaces", free: "1", premium: "Ilimitado", celestial: "Ilimitado + XR", enterprise: "Ilimitado + Custom" },
        { name: "Chat/Grupos", free: "Limitado", premium: "Ilimitado", celestial: "Ilimitado + Canales", enterprise: "Enterprise" },
        { name: "Lives", free: "Vista", premium: "HD/4K", celestial: "8K/XR", enterprise: "Custom" }
      ]
    },
    {
      category: "Herramientas Pro",
      features: [
        { name: "Crisis Monitor", free: "No", premium: "No", celestial: "Sí", enterprise: "Sí + Custom" },
        { name: "Book PI", free: "No", premium: "No", celestial: "Sí", enterprise: "Sí + Audit" },
        { name: "API Access", free: "No", premium: "Básico", celestial: "Completo", enterprise: "Enterprise" }
      ]
    }
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Elige Tu <span className="gradient-text">Membresía</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Desde Free hasta Empresarial, encuentra el plan perfecto para tus necesidades
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {tiers.map((tier, index) => {
            const Icon = tier.icon;
            return (
              <Card 
                key={index}
                className={`glass-effect p-6 flex flex-col ${
                  tier.popular ? "border-primary shadow-cyber scale-105 relative" : ""
                }`}
              >
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-gradient-to-r from-primary to-secondary text-white">
                      Más Popular
                    </Badge>
                  </div>
                )}

                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${tier.color} flex items-center justify-center mb-4 animate-glow`}>
                  <Icon className="h-8 w-8 text-white" />
                </div>

                <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{tier.description}</p>

                <div className="mb-6">
                  {tier.isEnterprise ? (
                    <div>
                      <p className="text-3xl font-bold">Contactar</p>
                      <p className="text-sm text-muted-foreground">Precio personalizado</p>
                    </div>
                  ) : (
                    <div>
                      <span className="text-4xl font-bold">${tier.price}</span>
                      <span className="text-muted-foreground">/mes</span>
                    </div>
                  )}
                </div>

                <ul className="space-y-3 mb-6 flex-1">
                  {tier.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm">
                      <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button 
                  className={tier.popular ? "bg-gradient-to-r from-primary to-secondary" : ""}
                  variant={tier.popular ? "default" : "outline"}
                >
                  {tier.isEnterprise ? "Contactar Ventas" : "Comenzar"}
                </Button>
              </Card>
            );
          })}
        </div>

        {/* Comparison Table */}
        <Card className="glass-effect p-8 mb-12">
          <h2 className="text-3xl font-bold text-center mb-8">Comparación Detallada</h2>
          
          <div className="space-y-8">
            {comparisonFeatures.map((section, idx) => (
              <div key={idx}>
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <Zap className="h-5 w-5 text-primary" />
                  {section.category}
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-3 px-4">Característica</th>
                        <th className="text-center py-3 px-4">Free</th>
                        <th className="text-center py-3 px-4">Premium</th>
                        <th className="text-center py-3 px-4">Celestial</th>
                        <th className="text-center py-3 px-4">Empresarial</th>
                      </tr>
                    </thead>
                    <tbody>
                      {section.features.map((feature, featureIdx) => (
                        <tr key={featureIdx} className="border-b border-border/50">
                          <td className="py-3 px-4 text-sm">{feature.name}</td>
                          <td className="text-center py-3 px-4 text-sm">{feature.free}</td>
                          <td className="text-center py-3 px-4 text-sm font-semibold text-primary">{feature.premium}</td>
                          <td className="text-center py-3 px-4 text-sm font-semibold text-yellow-500">{feature.celestial}</td>
                          <td className="text-center py-3 px-4 text-sm font-semibold text-purple-500">{feature.enterprise}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Benefits Section */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Card className="glass-effect p-6 text-center">
            <TrendingUp className="h-12 w-12 mx-auto mb-4 text-primary" />
            <h3 className="font-bold mb-2">Monetización</h3>
            <p className="text-sm text-muted-foreground">
              Gana hasta 90% de tus ingresos con nuestra economía justa
            </p>
          </Card>
          <Card className="glass-effect p-6 text-center">
            <Users className="h-12 w-12 mx-auto mb-4 text-primary" />
            <h3 className="font-bold mb-2">Comunidad Global</h3>
            <p className="text-sm text-muted-foreground">
              Conecta con millones de usuarios en el metaverso TAMV
            </p>
          </Card>
          <Card className="glass-effect p-6 text-center">
            <Infinity className="h-12 w-12 mx-auto mb-4 text-primary" />
            <h3 className="font-bold mb-2">Escalable</h3>
            <p className="text-sm text-muted-foreground">
              Cambia de plan en cualquier momento según tus necesidades
            </p>
          </Card>
        </div>

        {/* FAQ CTA */}
        <Card className="glass-effect p-8 text-center border-primary/30">
          <h2 className="text-2xl font-bold mb-4">¿Tienes Dudas?</h2>
          <p className="text-muted-foreground mb-6">
            Nuestro equipo está listo para ayudarte a elegir el plan perfecto
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button variant="outline">Ver FAQ</Button>
            <Button className="bg-gradient-to-r from-primary to-secondary">
              Contactar Soporte
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Membership;
