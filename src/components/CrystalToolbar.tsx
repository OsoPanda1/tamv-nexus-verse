import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronLeft, ChevronRight, Home, User, MessageSquare, Sparkles, 
  Radio, Users, Music, Coins, Vote, BookOpen, Shield, Eye, Brain, 
  Gift, Github, Atom, Settings, Bell, Search, Zap, Palette, Volume2,
  Camera, Video, Image, FileText, Download, Upload, Share2, Heart,
  Star, Trophy, Target, Rocket, Compass, Map, Globe, Layers
} from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

interface ToolbarItem {
  icon: React.ElementType;
  label: string;
  path?: string;
  action?: () => void;
  color?: string;
}

interface CrystalToolbarProps {
  position: 'left' | 'right';
}

const leftItems: ToolbarItem[] = [
  { icon: Home, label: 'Inicio', path: '/', color: 'cyan' },
  { icon: User, label: 'Perfil', path: '/profile', color: 'cyan' },
  { icon: MessageSquare, label: 'Isabella AI', path: '/isabella', color: 'magenta' },
  { icon: Sparkles, label: 'DreamSpaces', path: '/dreamspaces', color: 'gold' },
  { icon: Radio, label: 'Lives', path: '/lives', color: 'cyan' },
  { icon: Users, label: 'Grupos', path: '/groups', color: 'emerald' },
  { icon: Music, label: 'KAOS Audio', path: '/kaos-audio', color: 'magenta' },
  { icon: Coins, label: 'Economía', path: '/economy', color: 'gold' },
  { icon: Vote, label: 'DAO', path: '/dao', color: 'cyan' },
  { icon: Gift, label: 'Tienda', path: '/store', color: 'magenta' },
];

const rightItems: ToolbarItem[] = [
  { icon: Search, label: 'Buscar', action: () => {}, color: 'cyan' },
  { icon: Bell, label: 'Alertas', action: () => {}, color: 'gold' },
  { icon: Eye, label: 'Sentinel', path: '/sentinel', color: 'cyan' },
  { icon: Shield, label: 'Crisis', path: '/crisis', color: 'magenta' },
  { icon: Brain, label: 'DEKATEOTL', path: '/dekateotl', color: 'emerald' },
  { icon: Atom, label: 'Singularity', path: '/singularity', color: 'cyan' },
  { icon: BookOpen, label: 'Docs', path: '/documentation', color: 'gold' },
  { icon: Github, label: 'DataGit', path: '/datagit', color: 'cyan' },
  { icon: Trophy, label: 'Paradigmas', path: '/paradigm-wall', color: 'gold' },
  { icon: Settings, label: 'Config', path: '/settings', color: 'cyan' },
];

export const CrystalToolbar: React.FC<CrystalToolbarProps> = ({ position }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);
  const navigate = useNavigate();
  const location = useLocation();

  const items = position === 'left' ? leftItems : rightItems;
  const isLeft = position === 'left';

  const handleItemClick = (item: ToolbarItem) => {
    if (item.path) {
      navigate(item.path);
    } else if (item.action) {
      item.action();
    }
  };

  const getColorClass = (color?: string) => {
    switch (color) {
      case 'magenta': return 'text-tamv-magenta hover:shadow-[0_0_20px_hsl(320,100%,55%/0.6)]';
      case 'gold': return 'text-tamv-gold hover:shadow-[0_0_20px_hsl(45,100%,55%/0.6)]';
      case 'emerald': return 'text-tamv-emerald hover:shadow-[0_0_20px_hsl(160,100%,40%/0.6)]';
      default: return 'text-tamv-cyber hover:shadow-[0_0_20px_hsl(185,100%,50%/0.6)]';
    }
  };

  return (
    <motion.div
      className={`fixed top-1/2 -translate-y-1/2 z-50 ${isLeft ? 'left-0' : 'right-0'}`}
      initial={false}
    >
      {/* Toggle Button */}
      <motion.button
        onClick={() => setIsExpanded(!isExpanded)}
        className={`absolute top-1/2 -translate-y-1/2 ${isLeft ? 'right-0 translate-x-full' : 'left-0 -translate-x-full'} 
          w-6 h-16 bg-background/80 backdrop-blur-xl border border-primary/30 
          flex items-center justify-center cursor-pointer z-10
          hover:bg-primary/20 transition-all duration-300
          ${isLeft ? 'rounded-r-lg border-l-0' : 'rounded-l-lg border-r-0'}`}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {isLeft ? (
          isExpanded ? <ChevronLeft className="w-4 h-4 text-primary" /> : <ChevronRight className="w-4 h-4 text-primary" />
        ) : (
          isExpanded ? <ChevronRight className="w-4 h-4 text-primary" /> : <ChevronLeft className="w-4 h-4 text-primary" />
        )}
      </motion.button>

      {/* Toolbar Container */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ x: isLeft ? -100 : 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: isLeft ? -100 : 100, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className={`
              bg-background/60 backdrop-blur-2xl 
              border border-primary/20
              ${isLeft ? 'rounded-r-2xl border-l-0' : 'rounded-l-2xl border-r-0'}
              p-3 space-y-2
              shadow-[0_0_40px_hsl(185,100%,50%/0.15)]
            `}
            style={{
              background: 'linear-gradient(135deg, hsl(230 30% 6% / 0.95), hsl(230 30% 3% / 0.98))',
            }}
          >
            {/* Glow Effect */}
            <div 
              className={`absolute inset-0 pointer-events-none ${isLeft ? 'rounded-r-2xl' : 'rounded-l-2xl'}`}
              style={{
                background: `linear-gradient(${isLeft ? '90deg' : '270deg'}, transparent, hsl(185 100% 50% / 0.05))`,
              }}
            />

            {items.map((item, index) => {
              const Icon = item.icon;
              const isActive = item.path && location.pathname === item.path;
              
              return (
                <motion.button
                  key={index}
                  onClick={() => handleItemClick(item)}
                  onMouseEnter={() => setHoveredItem(index)}
                  onMouseLeave={() => setHoveredItem(null)}
                  className={`
                    relative w-12 h-12 rounded-xl flex items-center justify-center
                    transition-all duration-300 group
                    ${isActive 
                      ? 'bg-primary/20 border border-primary/50' 
                      : 'bg-transparent hover:bg-primary/10 border border-transparent hover:border-primary/30'
                    }
                    ${getColorClass(item.color)}
                  `}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, x: isLeft ? -20 : 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Icon className="w-5 h-5" />
                  
                  {/* Tooltip */}
                  <AnimatePresence>
                    {hoveredItem === index && (
                      <motion.div
                        initial={{ opacity: 0, x: isLeft ? 10 : -10, scale: 0.8 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, x: isLeft ? 10 : -10, scale: 0.8 }}
                        className={`
                          absolute ${isLeft ? 'left-full ml-3' : 'right-full mr-3'} 
                          px-3 py-1.5 rounded-lg whitespace-nowrap
                          bg-background/95 backdrop-blur-xl border border-primary/30
                          text-sm font-medium text-foreground
                          shadow-lg
                        `}
                      >
                        {item.label}
                        <div 
                          className={`
                            absolute top-1/2 -translate-y-1/2 
                            ${isLeft ? '-left-1' : '-right-1'}
                            w-2 h-2 rotate-45 bg-background/95 border-primary/30
                            ${isLeft ? 'border-l border-b' : 'border-r border-t'}
                          `}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Active Indicator */}
                  {isActive && (
                    <motion.div
                      layoutId={`active-${position}`}
                      className={`absolute ${isLeft ? '-right-1' : '-left-1'} top-1/2 -translate-y-1/2 w-1 h-6 bg-primary rounded-full`}
                    />
                  )}
                </motion.button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default CrystalToolbar;
