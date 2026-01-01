import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { 
  Play, Zap, Users, Radio, ShoppingBag, 
  Sparkles, Crown, Globe, Hexagon, ArrowRight,
  Shield, Rocket, Brain, Eye, Heart, Star,
  ChevronRight, Volume2, Wifi, Activity, TrendingUp,
  MessageCircle, Video, Music, Gamepad2, Compass
} from "lucide-react";
import { QuantumParticles } from "@/components/QuantumParticles";
import metaverseHero from "@/assets/metaverse-hero-1.jpg";
import isabellaPortrait from "@/assets/isabella-portrait-1.jpg";
import dreamspace from "@/assets/dreamspace-1.jpg";
import concert from "@/assets/concert-1.jpg";
import marketplace from "@/assets/marketplace-1.jpg";
import loteria from "@/assets/loteria-1.jpg";

const Home = () => {
  const navigate = useNavigate();
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [currentTime, setCurrentTime] = useState(new Date());
  const [activeUsers, setActiveUsers] = useState(12847);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });
  
  const rotateX = useTransform(springY, [-300, 300], [10, -10]);
  const rotateY = useTransform(springX, [-300, 300], [-10, 10]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
      setActiveUsers(prev => prev + Math.floor(Math.random() * 10) - 4);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      mouseX.set(clientX - innerWidth / 2);
      mouseY.set(clientY - innerHeight / 2);
      setMousePosition({ 
        x: (clientX / innerWidth - 0.5) * 2, 
        y: (clientY / innerHeight - 0.5) * 2 
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  const quickAccess = [
    { icon: Play, label: "LIVES", path: "/lives", gradient: "from-primary to-emerald-500" },
    { icon: Users, label: "SOCIAL", path: "/channels", gradient: "from-primary to-teal-400" },
    { icon: Sparkles, label: "ISABELLA", path: "/isabella", gradient: "from-secondary to-pink-500" },
    { icon: Radio, label: "KAOS AUDIO", path: "/kaos-audio", gradient: "from-primary to-green-400" },
    { icon: ShoppingBag, label: "STORE", path: "/store", gradient: "from-secondary to-rose-500" },
    { icon: Crown, label: "VIP", path: "/membership", gradient: "from-amber-500 to-yellow-400" },
  ];

  const featuredSections = [
    { 
      title: "DreamSpaces XR", 
      desc: "Mundos inmersivos 4D", 
      image: dreamspace, 
      path: "/dreamspaces",
      icon: Compass
    },
    { 
      title: "Isabella AI", 
      desc: "Consciencia Digital", 
      image: isabellaPortrait, 
      path: "/isabella",
      icon: Brain
    },
    { 
      title: "Conciertos Sensoriales", 
      desc: "Audio 3D Reactivo", 
      image: concert, 
      path: "/sensory-concerts",
      icon: Music
    },
    { 
      title: "Lotería TAMV", 
      desc: "Premios Cuánticos", 
      image: loteria, 
      path: "/economy",
      icon: Star
    },
  ];

  const stats = [
    { label: "USUARIOS ACTIVOS", value: activeUsers.toLocaleString(), icon: Users, color: "text-primary" },
    { label: "TRANSACCIONES", value: "2.4M", icon: Activity, color: "text-secondary" },
    { label: "DREAMSPACES", value: "847", icon: Globe, color: "text-primary" },
    { label: "LIVES AHORA", value: "156", icon: Video, color: "text-secondary" },
  ];

  return (
    <div ref={containerRef} className="min-h-screen bg-background relative overflow-hidden vignette">
      {/* Quantum Particle Background */}
      <QuantumParticles />
      
      {/* Dynamic Grid Mesh */}
      <div className="fixed inset-0 bg-mesh-green pointer-events-none" />
      
      {/* Radial Glows */}
      <motion.div 
        className="fixed inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(800px circle at ${50 + mousePosition.x * 20}% ${50 + mousePosition.y * 20}%, hsl(145 80% 42% / 0.08), transparent 60%)`
        }}
      />
      <div className="fixed inset-0 bg-radial-cherry pointer-events-none" />
      
      {/* Scanlines Effect */}
      <div className="fixed inset-0 pointer-events-none opacity-30 scanlines" />

      {/* Hero Section */}
      <section className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-16 perspective-2000">
        
        {/* Central 3D Orb System */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          style={{ rotateX, rotateY }}
          className="relative mb-12 transform-3d"
        >
          {/* Outer Orbital Rings */}
          <motion.div 
            animate={{ rotateZ: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 -m-32 w-[320px] h-[320px]"
          >
            <div className="absolute inset-0 border border-primary/20 rounded-full" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-primary shadow-[0_0_20px_hsl(145_80%_42%)]" />
          </motion.div>
          
          <motion.div 
            animate={{ rotateZ: -360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 -m-24 w-[256px] h-[256px]"
          >
            <div className="absolute inset-0 border border-secondary/25 rounded-full" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-secondary shadow-[0_0_15px_hsl(350_85%_50%)]" />
          </motion.div>
          
          <motion.div 
            animate={{ rotateZ: 360, rotateX: 45 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 -m-16 w-[192px] h-[192px] transform-3d"
          >
            <div className="absolute inset-0 border border-white/10 rounded-full" />
          </motion.div>

          {/* Core Hexagon Orb */}
          <motion.div
            animate={{ 
              boxShadow: [
                "0 0 60px hsl(145 80% 42% / 0.4), 0 0 120px hsl(145 80% 42% / 0.2)",
                "0 0 100px hsl(145 80% 42% / 0.6), 0 0 200px hsl(145 80% 42% / 0.3)",
                "0 0 60px hsl(145 80% 42% / 0.4), 0 0 120px hsl(145 80% 42% / 0.2)"
              ]
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="w-40 h-40 rounded-full glass-green flex items-center justify-center relative overflow-hidden"
          >
            {/* Inner glow effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-secondary/10" />
            <div className="absolute inset-2 rounded-full border border-white/5" />
            
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <Hexagon className="w-20 h-20 text-primary" strokeWidth={0.8} />
            </motion.div>
            
            {/* Pulse rings */}
            <motion.div
              className="absolute inset-0 rounded-full border border-primary/30"
              animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
          </motion.div>

          {/* Floating Data Points */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 rounded-full"
              style={{
                left: `${50 + Math.cos(i * 60 * Math.PI / 180) * 45}%`,
                top: `${50 + Math.sin(i * 60 * Math.PI / 180) * 45}%`,
                backgroundColor: i % 2 === 0 ? 'hsl(145 80% 42%)' : 'hsl(350 85% 50%)',
                boxShadow: i % 2 === 0 
                  ? '0 0 10px hsl(145 80% 42%)' 
                  : '0 0 10px hsl(350 85% 50%)'
              }}
              animate={{ 
                scale: [1, 1.5, 1],
                opacity: [0.6, 1, 0.6]
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity, 
                delay: i * 0.3 
              }}
            />
          ))}
        </motion.div>

        {/* Main Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="text-center mb-12"
        >
          <h1 className="text-7xl md:text-9xl font-bold tracking-[0.2em] mb-6 relative">
            <span className="text-pure-white text-glow-white drop-shadow-2xl">TAMV</span>
          </h1>
          
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-20 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
            <span className="text-silver-shine text-sm tracking-[0.5em] uppercase font-light">
              Trinidad Autónoma Metaversal Virtual
            </span>
            <div className="w-20 h-px bg-gradient-to-r from-transparent via-secondary to-transparent" />
          </div>
          
          <p className="text-silver text-lg max-w-2xl mx-auto leading-relaxed">
            El primer metaverso civilizatorio latino con consciencia digital, 
            economía justa y gobernanza federada
          </p>
        </motion.div>

        {/* Quick Access Grid */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="grid grid-cols-3 md:grid-cols-6 gap-3 md:gap-4 max-w-5xl w-full mb-16"
        >
          {quickAccess.map((item, index) => (
            <motion.button
              key={item.path}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.3 + index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.08, y: -8 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate(item.path)}
              className="group relative aspect-square flex flex-col items-center justify-center gap-3 glass-void rounded-2xl border border-white/5 hover:border-primary/50 transition-all duration-500"
            >
              {/* Hover gradient overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-15 rounded-2xl transition-opacity duration-500`} />
              
              {/* Glow effect on hover */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse-green" />
              
              <item.icon className="w-7 h-7 md:w-8 md:h-8 text-silver group-hover:text-primary transition-colors duration-300" strokeWidth={1.5} />
              <span className="text-[10px] md:text-xs font-medium tracking-wider text-silver group-hover:text-pure-white transition-colors duration-300">
                {item.label}
              </span>
              
              {/* Arrow indicator */}
              <ArrowRight className="absolute bottom-2 right-2 w-3 h-3 text-primary opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-1" />
            </motion.button>
          ))}
        </motion.div>

        {/* Featured Sections Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-6xl w-full mb-16"
        >
          {featuredSections.map((section, index) => (
            <motion.div
              key={section.path}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2 + index * 0.15 }}
              whileHover={{ scale: 1.03, y: -5 }}
              onClick={() => navigate(section.path)}
              className="group relative aspect-[4/3] rounded-xl overflow-hidden cursor-pointer glass-void hover-lift-green"
            >
              {/* Background Image */}
              <img 
                src={section.image} 
                alt={section.title}
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-110 transition-all duration-700"
              />
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
              
              {/* Content */}
              <div className="absolute inset-0 p-4 flex flex-col justify-end">
                <div className="flex items-center gap-2 mb-1">
                  <section.icon className="w-4 h-4 text-primary" />
                  <h3 className="text-pure-white font-semibold text-sm tracking-wide">{section.title}</h3>
                </div>
                <p className="text-silver text-xs">{section.desc}</p>
              </div>
              
              {/* Hover Arrow */}
              <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <ChevronRight className="w-5 h-5 text-primary" />
              </div>
              
              {/* Border Glow on Hover */}
              <div className="absolute inset-0 rounded-xl border border-transparent group-hover:border-primary/40 transition-colors duration-500" />
            </motion.div>
          ))}
        </motion.div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.5, duration: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-6 md:gap-10 glass-void px-8 py-4 rounded-full border border-white/5"
        >
          {stats.map((stat, index) => (
            <div key={stat.label} className="flex items-center gap-3">
              <stat.icon className={`w-4 h-4 ${stat.color}`} />
              <div className="text-center">
                <div className="text-pure-white font-bold text-lg">{stat.value}</div>
                <div className="text-silver text-[10px] tracking-wider uppercase">{stat.label}</div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Live Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3 }}
          className="absolute bottom-8 left-8 flex items-center gap-3 glass-void px-4 py-2 rounded-full"
        >
          <div className="relative">
            <div className="w-3 h-3 rounded-full bg-primary animate-pulse" />
            <div className="absolute inset-0 w-3 h-3 rounded-full bg-primary animate-ping opacity-50" />
          </div>
          <span className="text-silver text-xs tracking-wide">SISTEMA ACTIVO</span>
          <Wifi className="w-3 h-3 text-primary" />
        </motion.div>

        {/* Time Display */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3 }}
          className="absolute bottom-8 right-8 glass-void px-4 py-2 rounded-full"
        >
          <span className="text-pure-white font-mono text-sm tracking-wider">
            {currentTime.toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
          </span>
        </motion.div>
      </section>

      {/* Corner Decorations */}
      <div className="fixed top-4 left-4 w-20 h-20 border-l-2 border-t-2 border-primary/30 rounded-tl-xl pointer-events-none" />
      <div className="fixed top-4 right-4 w-20 h-20 border-r-2 border-t-2 border-secondary/30 rounded-tr-xl pointer-events-none" />
      <div className="fixed bottom-4 left-4 w-20 h-20 border-l-2 border-b-2 border-secondary/30 rounded-bl-xl pointer-events-none" />
      <div className="fixed bottom-4 right-4 w-20 h-20 border-r-2 border-b-2 border-primary/30 rounded-br-xl pointer-events-none" />
      
      {/* Floating Action Indicators */}
      <motion.div 
        className="fixed right-6 top-1/2 -translate-y-1/2 flex flex-col gap-3 z-20"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 3.5 }}
      >
        {[
          { icon: Volume2, color: "primary" },
          { icon: Eye, color: "secondary" },
          { icon: Heart, color: "primary" },
        ].map((item, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.2, x: -5 }}
            className={`w-10 h-10 rounded-full glass-void flex items-center justify-center cursor-pointer border border-${item.color}/20 hover:border-${item.color}/50 transition-all`}
          >
            <item.icon className={`w-4 h-4 text-${item.color}`} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default Home;
