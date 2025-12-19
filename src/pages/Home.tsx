import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { 
  Play, Rocket, ArrowRight, Sparkles
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useRef, useState, useEffect } from "react";

export default function Home() {
  const navigate = useNavigate();
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const [viewerCount, setViewerCount] = useState(42847);

  const heroY = useTransform(scrollYProgress, [0, 0.5], [0, -150]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);
  const scaleProgress = useTransform(scrollYProgress, [0, 0.3], [1, 0.9]);

  useEffect(() => {
    const interval = setInterval(() => {
      setViewerCount(prev => prev + Math.floor(Math.random() * 20 - 5));
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  const quickActions = [
    { emoji: "🎬", label: "Lives", path: "/lives" },
    { emoji: "🌌", label: "Spaces", path: "/dreamspaces" },
    { emoji: "🎁", label: "Regalos", path: "/store" },
    { emoji: "💎", label: "TAU", path: "/economy" },
  ];

  return (
    <div className="min-h-screen overflow-hidden relative bg-background">
      {/* HERO - INMERSIVO */}
      <motion.section 
        ref={heroRef}
        className="relative h-screen flex items-center justify-center overflow-hidden"
        style={{ y: heroY, opacity: heroOpacity, scale: scaleProgress }}
      >
        {/* Orbs animados */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div 
            className="absolute w-[1200px] h-[1200px] rounded-full blur-[150px] opacity-40"
            style={{ 
              background: "radial-gradient(circle, hsl(280 100% 50%), transparent 60%)",
              top: "-40%",
              left: "-30%"
            }}
            animate={{ 
              scale: [1, 1.3, 1],
              rotate: [0, 90, 0],
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div 
            className="absolute w-[1000px] h-[1000px] rounded-full blur-[120px] opacity-35"
            style={{ 
              background: "radial-gradient(circle, hsl(200 100% 50%), transparent 60%)",
              bottom: "-30%",
              right: "-20%"
            }}
            animate={{ 
              scale: [1.2, 1, 1.2],
              rotate: [0, -60, 0],
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div 
            className="absolute w-[600px] h-[600px] rounded-full blur-[100px] opacity-25"
            style={{ 
              background: "radial-gradient(circle, hsl(340 100% 60%), transparent 60%)",
              top: "30%",
              left: "50%",
              transform: "translateX(-50%)"
            }}
            animate={{ 
              scale: [1, 1.5, 1],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>

        {/* Grid pattern overlay */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(hsl(var(--primary)) 1px, transparent 1px),
                              linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)`,
            backgroundSize: '100px 100px'
          }}
        />

        {/* Content */}
        <div className="relative z-10 text-center px-4">
          {/* Live badge */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, type: "spring", bounce: 0.5 }}
            className="mb-8"
          >
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-red-500/20 border border-red-500/40 backdrop-blur-xl">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
              </span>
              <span className="text-red-400 font-bold text-sm tracking-wide">
                {viewerCount.toLocaleString()} EN VIVO
              </span>
            </div>
          </motion.div>

          {/* Logo masivo */}
          <motion.h1 
            className="text-[6rem] sm:text-[10rem] md:text-[14rem] lg:text-[18rem] font-black leading-[0.8] tracking-tighter select-none"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <motion.span 
              className="block bg-gradient-to-b from-white via-white/90 to-white/40 bg-clip-text text-transparent drop-shadow-2xl"
              animate={{ 
                textShadow: [
                  "0 0 80px rgba(168, 85, 247, 0.5)",
                  "0 0 120px rgba(236, 72, 153, 0.5)",
                  "0 0 80px rgba(168, 85, 247, 0.5)"
                ]
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              TAMV
            </motion.span>
          </motion.h1>

          {/* Tagline mínimo */}
          <motion.p 
            className="text-xl md:text-3xl font-medium text-muted-foreground/80 mt-4 tracking-wide"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            METAVERSO PARA CREADORES
          </motion.p>

          {/* CTAs */}
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <Button 
              size="lg" 
              className="text-lg px-12 py-7 rounded-full bg-white text-black hover:bg-white/90 shadow-2xl shadow-white/20 transform hover:scale-105 transition-all font-bold"
              onClick={() => navigate("/auth")}
            >
              <Rocket className="h-5 w-5 mr-2" />
              ENTRAR
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="text-lg px-12 py-7 rounded-full border-2 border-white/20 hover:bg-white/10 hover:border-white/40 transform hover:scale-105 transition-all font-bold"
              onClick={() => navigate("/lives")}
            >
              <Play className="h-5 w-5 mr-2" />
              VER LIVES
            </Button>
          </motion.div>

          {/* Quick actions */}
          <motion.div 
            className="flex justify-center gap-6 mt-16"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
          >
            {quickActions.map((action, i) => (
              <motion.button
                key={action.label}
                onClick={() => navigate(action.path)}
                className="group flex flex-col items-center gap-2"
                whileHover={{ scale: 1.1, y: -5 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 + i * 0.1 }}
              >
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 flex items-center justify-center text-3xl md:text-4xl group-hover:bg-white/10 group-hover:border-white/20 transition-all group-hover:shadow-xl group-hover:shadow-primary/20">
                  {action.emoji}
                </div>
                <span className="text-xs md:text-sm text-muted-foreground group-hover:text-foreground transition-colors font-medium">
                  {action.label}
                </span>
              </motion.button>
            ))}
          </motion.div>
        </div>

        {/* Scroll hint */}
        <motion.div 
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center p-2">
            <motion.div 
              className="w-1.5 h-1.5 rounded-full bg-white/60"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </motion.section>

      {/* FEATURED SECTION - Visual puro */}
      <section className="relative min-h-screen flex items-center py-24 px-4">
        <div className="container mx-auto max-w-7xl">
          <motion.div
            className="grid lg:grid-cols-2 gap-12 items-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            {/* Visual lado izquierdo */}
            <motion.div
              className="relative aspect-square max-w-lg mx-auto"
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              {/* Círculos orbitales */}
              <motion.div 
                className="absolute inset-0 rounded-full border border-white/10"
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              >
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-purple-500 shadow-lg shadow-purple-500/50" />
              </motion.div>
              <motion.div 
                className="absolute inset-8 rounded-full border border-white/10"
                animate={{ rotate: -360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              >
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-3 h-3 rounded-full bg-cyan-500 shadow-lg shadow-cyan-500/50" />
              </motion.div>
              <motion.div 
                className="absolute inset-16 rounded-full border border-white/10"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <div className="absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-pink-500 shadow-lg shadow-pink-500/50" />
              </motion.div>
              
              {/* Centro */}
              <div className="absolute inset-24 rounded-full bg-gradient-to-br from-primary/20 to-purple-500/20 backdrop-blur-3xl border border-white/10 flex items-center justify-center">
                <motion.div
                  animate={{ 
                    scale: [1, 1.1, 1],
                    rotate: [0, 5, -5, 0]
                  }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="text-7xl"
                >
                  🌌
                </motion.div>
              </div>
            </motion.div>

            {/* Texto mínimo lado derecho */}
            <motion.div
              className="text-center lg:text-left"
              initial={{ x: 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-primary">EXPERIENCIA XR</span>
              </div>
              
              <h2 className="text-4xl md:text-6xl lg:text-7xl font-black leading-[0.9] mb-6">
                <span className="text-foreground">CREA</span>
                <br />
                <span className="bg-gradient-to-r from-primary via-purple-400 to-pink-500 bg-clip-text text-transparent">MUNDOS</span>
              </h2>
              
              <p className="text-lg text-muted-foreground max-w-md mb-8">
                Espacios inmersivos donde tu contenido cobra vida.
              </p>
              
              <Button 
                size="lg" 
                className="rounded-full px-8 py-6 text-lg font-bold bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90"
                onClick={() => navigate("/dreamspaces")}
              >
                EXPLORAR
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* LIVE PREVIEW SECTION */}
      <section className="relative min-h-screen flex items-center py-24 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-red-500/5 to-transparent" />
        
        <div className="container mx-auto max-w-7xl relative z-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/20 border border-red-500/40 mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
              </span>
              <span className="text-sm font-medium text-red-400">STREAMING</span>
            </div>
            
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-black leading-[0.9]">
              <span className="bg-gradient-to-r from-red-500 via-pink-500 to-orange-500 bg-clip-text text-transparent">
                LIVES ÉPICOS
              </span>
            </h2>
          </motion.div>

          {/* Grid de previews */}
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { emoji: "🎮", name: "PixelQueen", viewers: "15.2K" },
              { emoji: "🎵", name: "BeatMaster", viewers: "8.7K" },
              { emoji: "🎨", name: "LunaStorm", viewers: "12.4K" },
            ].map((creator, i) => (
              <motion.div
                key={creator.name}
                className="group cursor-pointer"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                whileHover={{ scale: 1.02, y: -5 }}
                onClick={() => navigate("/lives")}
              >
                <div className="relative aspect-video rounded-3xl overflow-hidden bg-gradient-to-br from-primary/20 via-purple-500/10 to-pink-500/20 border border-white/10 group-hover:border-white/20 transition-all">
                  {/* Emoji avatar */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-8xl opacity-80 group-hover:scale-110 transition-transform">
                      {creator.emoji}
                    </span>
                  </div>
                  
                  {/* Live badge */}
                  <div className="absolute top-4 left-4">
                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-red-500 text-white text-xs font-bold">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
                      </span>
                      LIVE
                    </div>
                  </div>
                  
                  {/* Viewer count */}
                  <div className="absolute top-4 right-4">
                    <div className="px-3 py-1.5 rounded-full bg-black/50 backdrop-blur-xl text-white text-xs font-medium">
                      👁 {creator.viewers}
                    </div>
                  </div>
                  
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  
                  {/* Name */}
                  <div className="absolute bottom-4 left-4">
                    <p className="text-white font-bold text-lg">{creator.name}</p>
                  </div>
                  
                  {/* Play button on hover */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-xl flex items-center justify-center">
                      <Play className="w-8 h-8 text-white fill-white" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div 
            className="text-center mt-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <Button 
              size="lg" 
              variant="outline" 
              className="rounded-full px-8 py-6 text-lg font-bold border-white/20 hover:bg-white/10"
              onClick={() => navigate("/lives")}
            >
              VER TODOS
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative min-h-[60vh] flex items-center justify-center py-24 px-4">
        <div className="absolute inset-0 bg-gradient-to-t from-primary/10 via-transparent to-transparent" />
        
        <motion.div
          className="text-center relative z-10"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-black mb-8">
            <span className="bg-gradient-to-r from-white via-white/90 to-white/70 bg-clip-text text-transparent">
              ÚNETE
            </span>
          </h2>
          
          <Button 
            size="lg" 
            className="text-xl px-16 py-8 rounded-full bg-white text-black hover:bg-white/90 shadow-2xl shadow-white/20 transform hover:scale-105 transition-all font-black"
            onClick={() => navigate("/auth")}
          >
            CREAR CUENTA
            <ArrowRight className="w-6 h-6 ml-3" />
          </Button>
        </motion.div>
      </section>
    </div>
  );
}
