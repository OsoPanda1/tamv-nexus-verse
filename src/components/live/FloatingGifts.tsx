import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Gift } from "@/components/VirtualGift";

interface FloatingGift {
  id: string;
  gift: Gift;
  sender: string;
  x: number;
  delay: number;
}

interface FloatingGiftsProps {
  gifts: FloatingGift[];
}

export const FloatingGifts = ({ gifts }: FloatingGiftsProps) => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-30">
      <AnimatePresence>
        {gifts.map((floatingGift) => (
          <FloatingGiftItem key={floatingGift.id} floatingGift={floatingGift} />
        ))}
      </AnimatePresence>
    </div>
  );
};

const FloatingGiftItem = ({ floatingGift }: { floatingGift: FloatingGift }) => {
  return (
    <motion.div
      initial={{ 
        opacity: 0, 
        scale: 0,
        x: `${floatingGift.x}%`,
        y: "100%"
      }}
      animate={{ 
        opacity: [0, 1, 1, 0], 
        scale: [0.5, 1.2, 1, 0.8],
        y: ["100%", "60%", "30%", "0%"],
        rotate: [0, -15, 15, 0]
      }}
      transition={{ 
        duration: 4,
        delay: floatingGift.delay,
        ease: "easeOut"
      }}
      className="absolute bottom-0"
      style={{ left: `${floatingGift.x}%` }}
    >
      {/* Gift Container */}
      <div className="relative">
        {/* Glow Effect */}
        <motion.div
          className="absolute inset-0 rounded-full blur-xl"
          style={{ 
            background: `radial-gradient(circle, ${floatingGift.gift.color}60, transparent)`,
            transform: "scale(2)"
          }}
          animate={{ 
            opacity: [0.5, 1, 0.5],
            scale: [1.5, 2.5, 1.5]
          }}
          transition={{ 
            duration: 1,
            repeat: Infinity
          }}
        />
        
        {/* Gift Icon */}
        <motion.div
          className="relative text-6xl"
          animate={{ 
            y: [0, -10, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ 
            duration: 0.5,
            repeat: Infinity
          }}
        >
          {floatingGift.gift.icon}
        </motion.div>

        {/* Sender Badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap"
        >
          <div 
            className="px-3 py-1 rounded-full text-xs font-bold backdrop-blur-xl"
            style={{ 
              background: `${floatingGift.gift.color}30`,
              border: `1px solid ${floatingGift.gift.color}50`
            }}
          >
            <span className="text-white">{floatingGift.sender}</span>
          </div>
        </motion.div>

        {/* Sparkle Particles */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full"
            style={{ 
              background: floatingGift.gift.color,
              boxShadow: `0 0 10px ${floatingGift.gift.color}`
            }}
            initial={{ 
              x: 0, 
              y: 0, 
              opacity: 1,
              scale: 1
            }}
            animate={{ 
              x: [0, (Math.random() - 0.5) * 100],
              y: [0, (Math.random() - 0.5) * 100],
              opacity: [1, 0],
              scale: [1, 0]
            }}
            transition={{ 
              duration: 1.5,
              delay: i * 0.1,
              repeat: Infinity,
              repeatDelay: 0.5
            }}
          />
        ))}
      </div>
    </motion.div>
  );
};

// Gift Explosion Effect Component
export const GiftExplosion = ({ gift, onComplete }: { gift: Gift; onComplete: () => void }) => {
  useEffect(() => {
    const timer = setTimeout(onComplete, 3000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center"
    >
      {/* Center Gift */}
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ 
          scale: [0, 1.5, 1],
          rotate: [0, 360]
        }}
        transition={{ duration: 0.8, ease: "backOut" }}
        className="relative"
      >
        <motion.span 
          className="text-9xl block"
          animate={{ 
            scale: [1, 1.2, 1],
          }}
          transition={{ 
            duration: 0.5,
            repeat: 3
          }}
        >
          {gift.icon}
        </motion.span>

        {/* Circular Glow */}
        <motion.div
          className="absolute inset-0 rounded-full -z-10"
          style={{ 
            background: `radial-gradient(circle, ${gift.color}80, transparent 70%)`
          }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ 
            scale: [0, 4, 6],
            opacity: [0, 0.8, 0]
          }}
          transition={{ duration: 1.5 }}
        />

        {/* Particle Ring */}
        {[...Array(20)].map((_, i) => {
          const angle = (i / 20) * Math.PI * 2;
          return (
            <motion.div
              key={i}
              className="absolute w-4 h-4 rounded-full"
              style={{ 
                background: gift.color,
                boxShadow: `0 0 20px ${gift.color}`,
                left: "50%",
                top: "50%"
              }}
              initial={{ 
                x: 0, 
                y: 0,
                scale: 0,
                opacity: 1
              }}
              animate={{ 
                x: Math.cos(angle) * 200,
                y: Math.sin(angle) * 200,
                scale: [0, 1, 0],
                opacity: [1, 1, 0]
              }}
              transition={{ 
                duration: 1.5,
                delay: i * 0.05,
                ease: "easeOut"
              }}
            />
          );
        })}
      </motion.div>

      {/* Gift Name Badge */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="absolute bottom-1/3 left-1/2 -translate-x-1/2"
      >
        <div 
          className="glass-epic px-8 py-4 rounded-2xl text-center"
          style={{ boxShadow: `0 0 50px ${gift.color}50` }}
        >
          <p className="text-3xl font-bold bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent">
            {gift.name}
          </p>
          <p className="text-lg text-primary font-bold mt-1">{gift.cost} TAU</p>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default FloatingGifts;
