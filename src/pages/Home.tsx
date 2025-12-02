import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Sparkles, Brain, Heart, Globe, Shield, Zap, 
  Palette, Users, Mic, Video, TrendingUp, Star 
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  const features = [
    { icon: Brain, title: "Isabella AI™", description: "IA emocional que te entiende", color: "from-purple-500 to-pink-500", path: "/isabella" },
    { icon: Sparkles, title: "DreamSpaces XR", description: "Mundos virtuales 3D/4D inmersivos", color: "from-primary to-purple-500", path: "/dreamspaces" },
    { icon: Heart, title: "Comunidad TAMV", description: "Creadores conectados", color: "from-pink-500 to-rose-500", path: "/channels" },
    { icon: Shield, title: "Book PI™", description: "Protección blockchain", color: "from-blue-500 to-cyan-500", path: "/book-pi" },
    { icon: Globe, title: "Conciertos XR", description: "Música multisensorial", color: "from-orange-500 to-yellow-500", path: "/sensory-concerts" },
    { icon: Zap, title: "FENIX Protocol", description: "Seguridad cuántica", color: "from-red-500 to-orange-500", path: "/crisis" },
  ];

  const creators = [
    { name: "Artistas Visuales", icon: Palette, count: "12.5K" },
    { name: "Músicos", icon: Mic, count: "8.3K" },
    { name: "Creadores Video", icon: Video, count: "15.7K" },
    { name: "Streamers", icon: TrendingUp, count: "6.2K" },
  ];

  return (
    <div className="min-h-screen overflow-hidden">
      {/* Hero Section IMPACTANTE */}
      <motion.section 
        className="relative min-h-screen flex items-center justify-center px-6 py-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        {/* Background con gradientes animados */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute w-[800px] h-[800px] bg-gradient-to-br from-primary/40 via-accent/30 to-secondary/40 rounded-full blur-3xl -top-1/2 -left-1/4 animate-pulse" style={{ animationDuration: '8s' }} />
          <div className="absolute w-[600px] h-[600px] bg-gradient-to-br from-pink-500/30 via-purple-500/30 to-blue-500/30 rounded-full blur-3xl top-1/3 -right-1/4 animate-pulse" style={{ animationDuration: '10s', animationDelay: '2s' }} />
          <div className="absolute w-[700px] h-[700px] bg-gradient-to-br from-orange-500/20 via-yellow-500/20 to-green-500/20 rounded-full blur-3xl bottom-0 left-1/2 animate-pulse" style={{ animationDuration: '12s', animationDelay: '4s' }} />
        </div>

        <div className="container relative z-10">
          <motion.div 
            className="text-center max-w-6xl mx-auto space-y-8"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Badge superior */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.4, type: "spring" }}
            >
              <Badge className="mx-auto px-6 py-2 text-lg bg-gradient-to-r from-primary to-accent border-0">
                🌐 La Red Social XR de Latinoamérica
              </Badge>
            </motion.div>

            {/* Título principal GIGANTE */}
            <motion.h1 
              className="text-7xl md:text-9xl font-black leading-none"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6, type: "spring", bounce: 0.3 }}
            >
              <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent block mb-4">
                TAMV
              </span>
              <span className="text-6xl md:text-7xl bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">
                DM-X4™
              </span>
            </motion.h1>

            {/* Tagline impactante */}
            <motion.p 
              className="text-3xl md:text-4xl font-bold text-foreground/90"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
            >
              Tu Identidad. Tu Creatividad. <br />
              <span className="text-primary">Tu Energía.</span> <span className="text-accent">Tu Gobernanza.</span>
            </motion.p>

            <motion.p 
              className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1 }}
            >
              Primera plataforma XR-Cognitiva donde creadores de contenido tienen <span className="text-primary font-bold">soberanía total</span> sobre su trabajo, ganan <span className="text-accent font-bold">TAU</span> por cada creación y gobiernan el ecosistema.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div 
              className="flex flex-wrap gap-4 justify-center pt-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3 }}
            >
              <Button 
                size="lg" 
                className="text-lg px-8 py-6 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 shadow-2xl shadow-purple-500/50 transform hover:scale-105 transition-all"
                onClick={() => navigate("/auth")}
              >
                <Sparkles className="h-6 w-6 mr-2" />
                Crear Cuenta Gratis
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="text-lg px-8 py-6 border-2 border-primary hover:bg-primary/10 transform hover:scale-105 transition-all"
                onClick={() => navigate("/dreamspaces")}
              >
                <Globe className="h-6 w-6 mr-2" />
                Explorar Mundos XR
              </Button>
            </motion.div>

            {/* Stats rápidas */}
            <motion.div 
              className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto pt-12"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5 }}
            >
              {creators.map((creator, i) => {
                const Icon = creator.icon;
                return (
                  <motion.div
                    key={i}
                    className="glass-tamv p-6 rounded-xl border border-primary/20 hover:border-primary/50 transition-all"
                    whileHover={{ scale: 1.05, y: -5 }}
                  >
                    <Icon className="w-8 h-8 mb-2 mx-auto text-primary" />
                    <p className="text-3xl font-bold">{creator.count}</p>
                    <p className="text-sm text-muted-foreground">{creator.name}</p>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Features Section VISUAL */}
      <section className="relative py-32 px-6 bg-gradient-to-b from-background via-background/50 to-background">
        <div className="container mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Badge className="mb-4 px-4 py-2 text-base bg-accent/20">
              Ecosistema Completo
            </Badge>
            <h2 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                Todo lo que necesitas
              </span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Herramientas profesionales para creadores que quieren controlar su destino digital
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card 
                    className="glass-epic p-8 h-full hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300 cursor-pointer group border border-border/50 hover:border-primary/50" 
                    onClick={() => navigate(feature.path)}
                  >
                    <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                      <Icon className="h-10 w-10 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">{feature.title}</h3>
                    <p className="text-muted-foreground text-lg mb-6">{feature.description}</p>
                    <Button 
                      variant="ghost" 
                      className="w-full group-hover:bg-primary/10 group-hover:text-primary"
                    >
                      Explorar <Star className="w-4 h-4 ml-2" />
                    </Button>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Final IMPACTANTE */}
      <section className="relative py-32 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-accent/20 to-secondary/20" />
        <div className="absolute inset-0">
          <div className="absolute w-[500px] h-[500px] bg-primary/30 rounded-full blur-3xl top-0 left-0 animate-pulse" style={{ animationDuration: '6s' }} />
          <div className="absolute w-[500px] h-[500px] bg-accent/30 rounded-full blur-3xl bottom-0 right-0 animate-pulse" style={{ animationDuration: '8s', animationDelay: '2s' }} />
        </div>
        
        <motion.div 
          className="container relative z-10 text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-6xl md:text-7xl font-black mb-6">
            <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              ¿Listo para crear?
            </span>
          </h2>
          <p className="text-2xl md:text-3xl text-foreground/80 mb-12 max-w-4xl mx-auto">
            Únete a miles de creadores que ya están construyendo el futuro de LATAM
          </p>
          <Button 
            size="lg" 
            className="text-2xl px-12 py-8 bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 shadow-2xl shadow-primary/50 transform hover:scale-105 transition-all"
            onClick={() => navigate("/auth")}
          >
            <Users className="h-8 w-8 mr-3" />
            Comenzar Ahora - Es Gratis
          </Button>
        </motion.div>
      </section>
    </div>
  );
}
