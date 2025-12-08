import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Gift {
  id: string;
  name: string;
  icon: string;
  color: string;
  cost: number;
  animation: "burst" | "spiral" | "rain" | "explosion" | "hearts" | "stars";
}

interface GiftDisplay {
  id: string;
  gift: Gift;
  sender: string;
  timestamp: number;
}

const GIFTS: Gift[] = [
  { id: "star", name: "Estrella Épica", icon: "⭐", color: "hsl(45, 100%, 60%)", cost: 10, animation: "burst" },
  { id: "heart", name: "Corazón Cuántico", icon: "💜", color: "hsl(280, 100%, 60%)", cost: 25, animation: "hearts" },
  { id: "rocket", name: "Cohete TAMV", icon: "🚀", color: "hsl(200, 100%, 60%)", cost: 50, animation: "spiral" },
  { id: "diamond", name: "Diamante XR", icon: "💎", color: "hsl(190, 100%, 70%)", cost: 100, animation: "explosion" },
  { id: "crown", name: "Corona Soberana", icon: "👑", color: "hsl(40, 100%, 55%)", cost: 200, animation: "rain" },
  { id: "galaxy", name: "Galaxia Infinita", icon: "🌌", color: "hsl(260, 100%, 50%)", cost: 500, animation: "stars" },
];

interface VirtualGiftProps {
  onSendGift?: (gift: Gift, sender: string) => void;
}

export const VirtualGift = ({ onSendGift }: VirtualGiftProps) => {
  const [activeGifts, setActiveGifts] = useState<GiftDisplay[]>([]);
  const [selectedGift, setSelectedGift] = useState<Gift | null>(null);

  const sendGift = (gift: Gift) => {
    const display: GiftDisplay = {
      id: `${Date.now()}-${Math.random()}`,
      gift,
      sender: "TÚ",
      timestamp: Date.now(),
    };
    
    setActiveGifts(prev => [...prev, display]);
    onSendGift?.(gift, "TÚ");

    // Remove after animation
    setTimeout(() => {
      setActiveGifts(prev => prev.filter(g => g.id !== display.id));
    }, 4000);
  };

  return (
    <div className="relative">
      {/* Gift Animation Overlay */}
      <AnimatePresence>
        {activeGifts.map((display) => (
          <GiftAnimation key={display.id} display={display} />
        ))}
      </AnimatePresence>

      {/* Gift Selector */}
      <div className="glass-epic rounded-2xl p-4">
        <h3 className="text-lg font-bold mb-4 text-center bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          🎁 Regalos Virtuales
        </h3>
        
        <div className="grid grid-cols-3 gap-3">
          {GIFTS.map((gift) => (
            <motion.button
              key={gift.id}
              whileHover={{ scale: 1.1, y: -5 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => sendGift(gift)}
              className="relative p-4 rounded-xl border border-border/50 hover:border-primary/50 transition-all group"
              style={{ 
                background: `linear-gradient(135deg, ${gift.color}20, transparent)`,
                boxShadow: `0 0 20px ${gift.color}30`
              }}
            >
              <motion.span 
                className="text-4xl block mb-2"
                animate={{ 
                  rotate: [0, -10, 10, -10, 0],
                  scale: [1, 1.1, 1]
                }}
                transition={{ 
                  duration: 2,
                  repeat: Infinity,
                  repeatDelay: 1
                }}
              >
                {gift.icon}
              </motion.span>
              <p className="text-xs font-medium text-center truncate">{gift.name}</p>
              <p className="text-xs text-primary font-bold">{gift.cost} TAU</p>
              
              {/* Glow effect on hover */}
              <div 
                className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                style={{ 
                  boxShadow: `0 0 30px ${gift.color}50, inset 0 0 20px ${gift.color}20`
                }}
              />
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
};

const GiftAnimation = ({ display }: { display: GiftDisplay }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      alpha: number;
      color: string;
      rotation: number;
      rotationSpeed: number;
    }

    const particles: Particle[] = [];
    let animationId: number;
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const { animation, color, icon } = display.gift;

    // Create particles based on animation type
    const createParticles = () => {
      const count = animation === "explosion" ? 100 : 50;
      
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 / count) * i;
        const speed = animation === "explosion" ? Math.random() * 10 + 5 : Math.random() * 5 + 2;
        
        particles.push({
          x: centerX,
          y: centerY,
          vx: Math.cos(angle) * speed * (animation === "burst" ? 1 : 0.5),
          vy: animation === "rain" ? Math.random() * 3 + 2 : Math.sin(angle) * speed,
          size: Math.random() * 20 + 10,
          alpha: 1,
          color,
          rotation: Math.random() * Math.PI * 2,
          rotationSpeed: (Math.random() - 0.5) * 0.2,
        });
      }
    };

    createParticles();

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((particle, index) => {
        // Update position
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.alpha *= 0.98;
        particle.rotation += particle.rotationSpeed;

        // Gravity for some animations
        if (["burst", "explosion", "rain"].includes(animation)) {
          particle.vy += 0.2;
        }

        // Spiral effect
        if (animation === "spiral") {
          particle.vx *= 0.99;
          particle.vy *= 0.99;
          const angle = Math.atan2(particle.y - centerY, particle.x - centerX);
          particle.x += Math.cos(angle + Math.PI / 2) * 2;
          particle.y += Math.sin(angle + Math.PI / 2) * 2;
        }

        if (particle.alpha < 0.01) return;

        // Draw particle
        ctx.save();
        ctx.translate(particle.x, particle.y);
        ctx.rotate(particle.rotation);
        ctx.globalAlpha = particle.alpha;

        // Glow effect
        ctx.shadowBlur = 20;
        ctx.shadowColor = color;

        ctx.font = `${particle.size}px Arial`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(icon, 0, 0);

        ctx.restore();
      });

      // Remove dead particles
      for (let i = particles.length - 1; i >= 0; i--) {
        if (particles[i].alpha < 0.01) {
          particles.splice(i, 1);
        }
      }

      if (particles.length > 0) {
        animationId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, [display]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 pointer-events-none z-50"
    >
      <canvas ref={canvasRef} className="absolute inset-0" />
      
      {/* Sender notification */}
      <motion.div
        initial={{ y: 100, opacity: 0, scale: 0.5 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: -50, opacity: 0, scale: 0.8 }}
        className="absolute top-1/3 left-1/2 -translate-x-1/2 glass-epic rounded-2xl px-8 py-4 flex items-center gap-4"
        style={{ 
          boxShadow: `0 0 50px ${display.gift.color}50, 0 0 100px ${display.gift.color}30`
        }}
      >
        <motion.span 
          className="text-6xl"
          animate={{ 
            scale: [1, 1.3, 1],
            rotate: [0, 360],
          }}
          transition={{ duration: 1, repeat: 2 }}
        >
          {display.gift.icon}
        </motion.span>
        <div>
          <p className="text-2xl font-bold">{display.sender}</p>
          <p className="text-lg text-muted-foreground">envió {display.gift.name}</p>
        </div>
      </motion.div>
    </motion.div>
  );
};

export { GIFTS };
export type { Gift };
