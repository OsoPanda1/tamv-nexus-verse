import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { 
  Play, Zap, Users, Radio, ShoppingBag, 
  Sparkles, Crown, Globe, Hexagon
} from "lucide-react";
import { BackgroundEffects } from "@/components/BackgroundEffects";

const Home = () => {
  const navigate = useNavigate();

  const quickAccess = [
    { icon: Play, label: "LIVES", path: "/lives", color: "from-red-500 to-orange-500" },
    { icon: Users, label: "SOCIAL", path: "/channels", color: "from-primary to-cyan-400" },
    { icon: Sparkles, label: "ISABELLA", path: "/isabella", color: "from-violet-500 to-purple-500" },
    { icon: Radio, label: "KAOS", path: "/kaos-audio", color: "from-emerald-500 to-teal-500" },
    { icon: ShoppingBag, label: "STORE", path: "/store", color: "from-secondary to-amber-400" },
    { icon: Crown, label: "VIP", path: "/membership", color: "from-yellow-500 to-orange-500" },
  ];

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <BackgroundEffects />
      
      {/* Ambient Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-radial-quantum opacity-50" />
        <div className="absolute bottom-0 left-1/4 w-[600px] h-[400px] bg-radial-gold opacity-30" />
        <div className="absolute inset-0 bg-mesh opacity-20" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-20">
        
        {/* Central Logo/Orb */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative mb-16"
        >
          {/* Outer Glow Rings */}
          <div className="absolute inset-0 -m-20">
            <div className="w-80 h-80 rounded-full border border-primary/20 animate-pulse-cyber" />
          </div>
          <div className="absolute inset-0 -m-12">
            <div className="w-64 h-64 rounded-full border border-primary/30" />
          </div>
          
          {/* Core Orb */}
          <motion.div
            animate={{ 
              boxShadow: [
                "0 0 60px hsl(185 100% 50% / 0.4)",
                "0 0 100px hsl(185 100% 50% / 0.6)",
                "0 0 60px hsl(185 100% 50% / 0.4)"
              ]
            }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="w-40 h-40 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/40 flex items-center justify-center backdrop-blur-xl"
          >
            <Hexagon className="w-16 h-16 text-primary animate-pulse" strokeWidth={1} />
          </motion.div>

          {/* Orbiting Elements */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 -m-16"
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-primary shadow-cyber" />
          </motion.div>
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 -m-24"
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-secondary shadow-gold" />
          </motion.div>
        </motion.div>

        {/* Logo Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-6xl md:text-8xl font-bold tracking-wider mb-4">
            <span className="gradient-text-cyber text-glow-cyber">TAMV</span>
          </h1>
          <div className="flex items-center justify-center gap-3 text-muted-foreground">
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-primary/50" />
            <span className="text-xs tracking-[0.3em] uppercase">Metaverse Protocol</span>
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-primary/50" />
          </div>
        </motion.div>

        {/* Quick Access Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="grid grid-cols-3 md:grid-cols-6 gap-4 md:gap-6 max-w-4xl w-full mb-16"
        >
          {quickAccess.map((item, index) => (
            <motion.button
              key={item.path}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9 + index * 0.1, duration: 0.4 }}
              whileHover={{ scale: 1.1, y: -5 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate(item.path)}
              className="group relative aspect-square flex flex-col items-center justify-center gap-2 glass-neon rounded-2xl hover-glow-cyber transition-all duration-300"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300`} />
              <item.icon className="w-6 h-6 md:w-8 md:h-8 text-foreground/70 group-hover:text-primary transition-colors" />
              <span className="text-[10px] md:text-xs font-medium tracking-wider text-muted-foreground group-hover:text-foreground transition-colors">
                {item.label}
              </span>
            </motion.button>
          ))}
        </motion.div>

        {/* Status Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.5 }}
          className="flex items-center gap-6 text-xs text-muted-foreground"
        >
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>ONLINE</span>
          </div>
          <div className="flex items-center gap-2">
            <Globe className="w-3 h-3" />
            <span>12.4K USERS</span>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="w-3 h-3 text-secondary" />
            <span>QUANTUM ACTIVE</span>
          </div>
        </motion.div>
      </div>

      {/* Corner Decorations */}
      <div className="fixed top-4 left-4 w-16 h-16 border-l border-t border-primary/20 rounded-tl-xl" />
      <div className="fixed top-4 right-4 w-16 h-16 border-r border-t border-primary/20 rounded-tr-xl" />
      <div className="fixed bottom-4 left-4 w-16 h-16 border-l border-b border-primary/20 rounded-bl-xl" />
      <div className="fixed bottom-4 right-4 w-16 h-16 border-r border-b border-primary/20 rounded-br-xl" />
    </div>
  );
};

export default Home;