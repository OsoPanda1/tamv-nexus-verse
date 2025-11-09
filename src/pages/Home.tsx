import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { 
  Sparkles, 
  Users, 
  Radio, 
  Shield, 
  Zap, 
  Globe,
  MessageCircle,
  Image as ImageIcon,
  TrendingUp
} from "lucide-react";
import heroBanner from "@/assets/hero-banner.jpg";
import { Link } from "react-router-dom";

const Home = () => {
  const features = [
    {
      icon: Sparkles,
      title: "Isabella AI",
      description: "Tu asistente personal emocional y multisensorial que evoluciona contigo"
    },
    {
      icon: Users,
      title: "DreamSpaces",
      description: "Espacios virtuales XR para conectar, crear y experimentar"
    },
    {
      icon: MessageCircle,
      title: "Chat Unificado",
      description: "Conversaciones, grupos y canales con inteligencia contextual"
    },
    {
      icon: Radio,
      title: "Lives & Streaming",
      description: "Transmisiones en vivo con monitoreo de integridad PI"
    },
    {
      icon: Shield,
      title: "Crisis Monitor",
      description: "Sistema institucional de auditoría y prevención en tiempo real"
    },
    {
      icon: ImageIcon,
      title: "Assets Certificados",
      description: "Galería de contenido verificado y trazabilidad completa"
    },
    {
      icon: TrendingUp,
      title: "Economía TAMV",
      description: "Sistema financiero justo con múltiples niveles de membresía"
    },
    {
      icon: Globe,
      title: "Interoperabilidad",
      description: "Protocolo Fénix+ para conectar con otros ecosistemas IA"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroBanner})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background"></div>
        </div>
        
        <div className="container relative z-10 text-center px-4">
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              Bienvenido a <span className="gradient-text">TAMV Online</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              El primer ecosistema digital que unifica todas las funcionalidades de redes sociales en una experiencia Web 4.0 institucional, emocional y multisensorial
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Link to="/profile">
                <Button size="lg" className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-lg px-8">
                  <Sparkles className="mr-2 h-5 w-5" />
                  Explorar Ahora
                </Button>
              </Link>
              <Link to="/dreamspaces">
                <Button size="lg" variant="outline" className="text-lg px-8">
                  Ver DreamSpaces
                </Button>
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-primary rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-primary rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Un Ecosistema <span className="gradient-text">Completo</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Todas las funcionalidades que necesitas, unificadas bajo el branding TAMV Online
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card 
                  key={index}
                  className="glass-effect p-6 hover:shadow-cyber transition-all duration-300 hover:-translate-y-1 cursor-pointer border-border/50"
                >
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4 animate-glow">
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Membership Tiers */}
      <section className="py-20 px-4 bg-card/30">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Niveles de <span className="gradient-text">Membresía</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Desde Free hasta Celestial, encuentra el plan perfecto para ti
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="p-8 glass-effect hover:shadow-cyber transition-all">
              <h3 className="text-2xl font-bold mb-2">Free</h3>
              <p className="text-3xl font-bold mb-4">$0<span className="text-sm text-muted-foreground">/mes</span></p>
              <ul className="space-y-2 text-sm">
                <li>✓ Perfil Universal</li>
                <li>✓ Chat básico</li>
                <li>✓ Isabella AI limitada</li>
                <li>✓ 1 DreamSpace</li>
              </ul>
            </Card>

            <Card className="p-8 glass-effect border-primary shadow-cyber hover:scale-105 transition-all">
              <div className="inline-block px-3 py-1 bg-gradient-to-r from-primary to-secondary rounded-full text-xs text-white mb-4">
                Popular
              </div>
              <h3 className="text-2xl font-bold mb-2">Premium</h3>
              <p className="text-3xl font-bold mb-4">$19<span className="text-sm text-muted-foreground">/mes</span></p>
              <ul className="space-y-2 text-sm">
                <li>✓ Todo en Free</li>
                <li>✓ Chat ilimitado</li>
                <li>✓ Isabella AI completa</li>
                <li>✓ DreamSpaces ilimitados</li>
                <li>✓ Lives HD</li>
                <li>✓ Assets certificados</li>
              </ul>
            </Card>

            <Card className="p-8 glass-effect hover:shadow-cyber transition-all">
              <h3 className="text-2xl font-bold mb-2">Celestial</h3>
              <p className="text-3xl font-bold mb-4">$99<span className="text-sm text-muted-foreground">/mes</span></p>
              <ul className="space-y-2 text-sm">
                <li>✓ Todo en Premium</li>
                <li>✓ API institucional</li>
                <li>✓ Crisis Monitor avanzado</li>
                <li>✓ Book PI completo</li>
                <li>✓ Soporte 24/7</li>
                <li>✓ Análisis avanzado</li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <Card className="max-w-4xl mx-auto p-12 glass-effect border-primary/30 shadow-cyber">
            <h2 className="text-4xl font-bold mb-4">
              Únete al <span className="gradient-text">Futuro Digital</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              TAMV Online está redefiniendo cómo interactuamos en el metaverso Web 4.0
            </p>
            <Button size="lg" className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-lg px-12">
              <Zap className="mr-2 h-5 w-5" />
              Comenzar Ahora
            </Button>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Home;
