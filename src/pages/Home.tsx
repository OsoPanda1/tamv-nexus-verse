import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Sparkles, Brain, Heart, Globe, Shield, Zap, 
  Palette, Users, Mic, Video, TrendingUp, Star,
  Play, Gift, Coins, Crown, Rocket, Eye,
  ArrowRight, ChevronDown
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useRef, useState, useEffect } from "react";
import { VirtualGift } from "@/components/VirtualGift";

export default function Home() {
  const navigate = useNavigate();
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const [viewerCount, setViewerCount] = useState(42847);

  // Parallax effects
  const heroY = useTransform(scrollYProgress, [0, 0.5], [0, -100]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  // Simulated live viewer count
  useEffect(() => {
    const interval = setInterval(() => {
      setViewerCount(prev => prev + Math.floor(Math.random() * 10 - 3));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const features = [
    { icon: Brain, title: "Isabella AI™", description: "IA emocional que te entiende y potencia tu creatividad", color: "from-purple-500 to-pink-500", path: "/isabella" },
    { icon: Sparkles, title: "DreamSpaces XR", description: "Mundos virtuales 3D/4D donde tu contenido cobra vida", color: "from-primary to-purple-500", path: "/dreamspaces" },
    { icon: Gift, title: "Regalos Virtuales", description: "Recibe y envía regalos épicos con efectos visuales", color: "from-yellow-500 to-orange-500", path: "/lives" },
    { icon: Shield, title: "Book PI™", description: "Tu contenido protegido en blockchain forever", color: "from-blue-500 to-cyan-500", path: "/book-pi" },
    { icon: Globe, title: "Conciertos XR", description: "Experiencias musicales multisensoriales únicas", color: "from-orange-500 to-red-500", path: "/sensory-concerts" },
    { icon: Coins, title: "Economía TAU", description: "Gana monedas por crear, monetiza tu talento", color: "from-green-500 to-emerald-500", path: "/economy" },
  ];

  const liveCreators = [
    { name: "LunaStorm", avatar: "🌙", viewers: 12400, category: "Art Digital", isLive: true },
    { name: "BeatMaster", avatar: "🎵", viewers: 8700, category: "Música", isLive: true },
    { name: "XRWizard", avatar: "🔮", viewers: 5300, category: "Desarrollo XR", isLive: true },
    { name: "PixelQueen", avatar: "👑", viewers: 15200, category: "Gaming", isLive: true },
  ];

  const stats = [
    { label: "Creadores", value: "127K+", icon: Users, color: "text-purple-400" },
    { label: "Contenido PI", value: "2.4M+", icon: Shield, color: "text-cyan-400" },
    { label: "TAU Ganados", value: "8.7M+", icon: Coins, color: "text-yellow-400" },
    { label: "Lives Hoy", value: "1.2K+", icon: Video, color: "text-pink-400" },
  ];

  return (
    <div className="min-h-screen overflow-hidden relative">
      {/* HERO SECTION - ÉPICO */}
      <motion.section 
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center px-4 py-20"
        style={{ y: heroY, opacity: heroOpacity }}
      >
        {/* Animated gradient orbs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div 
            className="absolute w-[1000px] h-[1000px] rounded-full blur-3xl opacity-30"
            style={{ 
              background: "radial-gradient(circle, hsl(280 100% 60%), transparent 70%)",
              top: "-30%",
              left: "-20%"
            }}
            animate={{ 
              scale: [1, 1.2, 1],
              x: [0, 50, 0],
              y: [0, 30, 0]
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div 
            className="absolute w-[800px] h-[800px] rounded-full blur-3xl opacity-25"
            style={{ 
              background: "radial-gradient(circle, hsl(200 100% 60%), transparent 70%)",
              bottom: "-20%",
              right: "-15%"
            }}
            animate={{ 
              scale: [1.2, 1, 1.2],
              x: [0, -40, 0],
              y: [0, -20, 0]
            }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div 
            className="absolute w-[600px] h-[600px] rounded-full blur-3xl opacity-20"
            style={{ 
              background: "radial-gradient(circle, hsl(340 100% 60%), transparent 70%)",
              top: "40%",
              left: "60%"
            }}
            animate={{ 
              scale: [1, 1.3, 1],
              rotate: [0, 180, 360]
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          />
        </div>

        <div className="container relative z-10 max-w-7xl mx-auto">
          <motion.div 
            className="text-center space-y-8"
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            {/* Live indicator */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: "spring", bounce: 0.5 }}
              className="flex items-center justify-center gap-3"
            >
              <Badge className="px-4 py-2 text-base bg-red-500/20 text-red-400 border border-red-500/50 flex items-center gap-2">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                </span>
                {viewerCount.toLocaleString()} creadores en vivo ahora
              </Badge>
            </motion.div>

            {/* Main title */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h1 className="text-[4rem] md:text-[8rem] lg:text-[10rem] font-black leading-none tracking-tighter">
                <motion.span 
                  className="block bg-gradient-to-r from-primary via-purple-400 to-pink-500 bg-clip-text text-transparent"
                  animate={{ 
                    backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
                  }}
                  transition={{ duration: 5, repeat: Infinity }}
                  style={{ backgroundSize: "200% 200%" }}
                >
                  TAMV
                </motion.span>
              </h1>
              <motion.p 
                className="text-2xl md:text-4xl lg:text-5xl font-bold mt-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <span className="text-foreground/90">La Red Social </span>
                <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
                  XR para Creadores
                </span>
              </motion.p>
            </motion.div>

            {/* Tagline */}
            <motion.p 
              className="text-lg md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              Crea contenido inmersivo, haz lives épicos, recibe regalos virtuales, 
              <span className="text-primary font-semibold"> gana TAU</span> y construye tu comunidad en mundos 3D.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
            >
              <Button 
                size="lg" 
                className="text-lg px-10 py-7 rounded-2xl bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 hover:from-purple-700 hover:via-pink-700 hover:to-orange-600 shadow-2xl shadow-purple-500/40 transform hover:scale-105 transition-all group"
                onClick={() => navigate("/auth")}
              >
                <Rocket className="h-6 w-6 mr-2 group-hover:rotate-12 transition-transform" />
                Comenzar Ahora
                <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="text-lg px-10 py-7 rounded-2xl border-2 border-primary/50 hover:bg-primary/10 hover:border-primary transform hover:scale-105 transition-all group"
                onClick={() => navigate("/lives")}
              >
                <Play className="h-6 w-6 mr-2 group-hover:scale-110 transition-transform" />
                Ver Lives
              </Button>
            </motion.div>

            {/* Quick stats */}
            <motion.div 
              className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-12"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 }}
            >
              {stats.map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={i}
                    className="glass-epic p-5 rounded-2xl"
                    whileHover={{ scale: 1.05, y: -5 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.2 + i * 0.1 }}
                  >
                    <Icon className={`w-7 h-7 mb-2 ${stat.color}`} />
                    <p className="text-2xl md:text-3xl font-black">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div 
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="h-8 w-8 text-muted-foreground" />
        </motion.div>
      </motion.section>

      {/* LIVE CREATORS SECTION */}
      <section className="relative py-24 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        
        <div className="container mx-auto max-w-7xl relative z-10">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Badge className="mb-4 px-4 py-2 text-base bg-red-500/20 text-red-400 border border-red-500/50">
              <span className="relative flex h-2 w-2 mr-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
              </span>
              EN VIVO AHORA
            </Badge>
            <h2 className="text-4xl md:text-6xl font-black mb-4">
              <span className="bg-gradient-to-r from-pink-500 via-red-500 to-orange-500 bg-clip-text text-transparent">
                Creadores en Directo
              </span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Únete a lives épicos, envía regalos y conecta en tiempo real
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {liveCreators.map((creator, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.03, y: -5 }}
              >
                <Card className="glass-epic overflow-hidden cursor-pointer group relative" onClick={() => navigate("/lives")}>
                  {/* Live indicator */}
                  <div className="absolute top-3 left-3 z-10">
                    <Badge className="bg-red-500 text-white px-2 py-0.5 text-xs flex items-center gap-1">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
                      </span>
                      LIVE
                    </Badge>
                  </div>
                  
                  {/* Viewer count */}
                  <div className="absolute top-3 right-3 z-10">
                    <Badge variant="secondary" className="bg-background/80 backdrop-blur-sm">
                      <Eye className="h-3 w-3 mr-1" />
                      {creator.viewers.toLocaleString()}
                    </Badge>
                  </div>

                  {/* Preview area with gradient */}
                  <div className="h-40 bg-gradient-to-br from-primary/30 via-purple-500/20 to-pink-500/30 flex items-center justify-center relative overflow-hidden">
                    <span className="text-7xl">{creator.avatar}</span>
                    <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                  </div>

                  {/* Info */}
                  <div className="p-4">
                    <h3 className="font-bold text-lg group-hover:text-primary transition-colors">{creator.name}</h3>
                    <p className="text-sm text-muted-foreground">{creator.category}</p>
                    <Button size="sm" className="w-full mt-3 bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600">
                      <Play className="h-4 w-4 mr-1" /> Ver Live
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Button variant="outline" size="lg" onClick={() => navigate("/lives")} className="rounded-xl">
              Ver Todos los Lives <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="relative py-24 px-4">
        <div className="container mx-auto max-w-7xl">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Badge className="mb-4 px-4 py-2 text-base bg-accent/20 border border-accent/50">
              Ecosistema Completo
            </Badge>
            <h2 className="text-4xl md:text-6xl font-black mb-6">
              <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                Todo para Crear
              </span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Herramientas profesionales que te dan control total sobre tu contenido y monetización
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
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform`}>
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">{feature.title}</h3>
                    <p className="text-muted-foreground text-base mb-6">{feature.description}</p>
                    <div className="flex items-center text-primary font-medium group-hover:gap-2 transition-all">
                      Explorar <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* GIFT DEMO SECTION */}
      <section className="relative py-24 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/10 via-orange-500/5 to-pink-500/10" />
        
        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Badge className="mb-4 px-4 py-2 text-base bg-yellow-500/20 text-yellow-400 border border-yellow-500/50">
                <Gift className="h-4 w-4 mr-2" />
                Sistema de Regalos
              </Badge>
              <h2 className="text-4xl md:text-5xl font-black mb-6">
                <span className="bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500 bg-clip-text text-transparent">
                  Regalos Virtuales Épicos
                </span>
              </h2>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Envía y recibe regalos con efectos visuales espectaculares durante los lives. 
                Cada regalo tiene animaciones únicas que iluminan toda la pantalla.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  "Efectos visuales explosivos tipo TikTok",
                  "Animaciones 3D con partículas",
                  "Sonidos personalizados inmersivos",
                  "Gana TAU con cada regalo recibido"
                ].map((item, i) => (
                  <motion.li 
                    key={i}
                    className="flex items-center gap-3"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <div className="h-8 w-8 rounded-full bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center">
                      <Star className="h-4 w-4 text-white" />
                    </div>
                    <span className="text-lg">{item}</span>
                  </motion.li>
                ))}
              </ul>
              <Button 
                size="lg" 
                className="rounded-xl bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600"
                onClick={() => navigate("/lives")}
              >
                <Gift className="h-5 w-5 mr-2" />
                Probar en un Live
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <VirtualGift />
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="relative py-32 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-accent/10 to-secondary/20" />
        <div className="absolute inset-0">
          <motion.div 
            className="absolute w-[600px] h-[600px] rounded-full blur-3xl"
            style={{ background: "radial-gradient(circle, hsl(280 100% 50% / 0.3), transparent)" }}
            animate={{ 
              x: ["-20%", "20%", "-20%"],
              y: ["-10%", "10%", "-10%"]
            }}
            transition={{ duration: 10, repeat: Infinity }}
          />
        </div>
        
        <motion.div 
          className="container relative z-10 text-center max-w-4xl mx-auto"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", bounce: 0.5 }}
          >
            <Crown className="h-20 w-20 mx-auto mb-8 text-yellow-400" />
          </motion.div>
          <h2 className="text-5xl md:text-7xl font-black mb-6">
            <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              Tu Momento es Ahora
            </span>
          </h2>
          <p className="text-xl md:text-2xl text-foreground/80 mb-12 max-w-2xl mx-auto leading-relaxed">
            Únete a la revolución de creadores que están construyendo el futuro del contenido en Latinoamérica
          </p>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button 
              size="lg" 
              className="text-xl px-14 py-8 rounded-2xl bg-gradient-to-r from-primary via-accent to-secondary hover:opacity-90 shadow-2xl shadow-primary/40"
              onClick={() => navigate("/auth")}
            >
              <Users className="h-7 w-7 mr-3" />
              Crear Cuenta Gratis
              <Sparkles className="h-5 w-5 ml-2" />
            </Button>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}
