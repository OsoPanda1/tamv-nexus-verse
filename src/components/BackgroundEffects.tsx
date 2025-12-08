import { useState, useEffect } from "react";
import { MatrixRain } from "./MatrixRain";
import { WaterDroplets } from "./WaterDroplets";
import { IridescentBubbles } from "./IridescentBubbles";
import { QuantumParticles } from "./QuantumParticles";
import { ParallaxStars } from "./effects/ParallaxStars";
import { HoloHexGrid } from "./effects/HoloHexGrid";
import { NeuronGrid } from "./effects/NeuronGrid";
import { CosmicVortex } from "./effects/CosmicVortex";
import { Button } from "./ui/button";
import { 
  Sparkles, Aperture, CloudRain, ScanEye, 
  Orbit, Hexagon, Brain, CircleDot, X 
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type EffectType = "quantum" | "matrix" | "water" | "bubbles" | "stars" | "holo" | "neuron" | "vortex" | "none";

interface Effect {
  key: EffectType;
  icon: typeof Sparkles;
  title: string;
  description: string;
}

const effects: Effect[] = [
  { key: "quantum", icon: Orbit, title: "Quantum", description: "Partículas cuánticas" },
  { key: "vortex", icon: CircleDot, title: "Vórtice", description: "Agujero negro cósmico" },
  { key: "stars", icon: Aperture, title: "Estrellas", description: "Galaxia parallax 3D" },
  { key: "holo", icon: Hexagon, title: "HoloGrid", description: "Malla holográfica neón" },
  { key: "neuron", icon: Brain, title: "Neural", description: "Red neuronal IA" },
  { key: "matrix", icon: ScanEye, title: "Matrix", description: "Lluvia de código" },
  { key: "water", icon: CloudRain, title: "Agua", description: "Gotas futuristas" },
  { key: "bubbles", icon: Sparkles, title: "Burbujas", description: "Iridiscentes flotantes" },
  { key: "none", icon: X, title: "Ninguno", description: "Sin efectos" },
];

export const BackgroundEffects = () => {
  const [effect, setEffect] = useState<EffectType>("quantum");
  const [showPanel, setShowPanel] = useState(false);

  const cycleEffect = () => {
    const currentIndex = effects.findIndex(e => e.key === effect);
    const nextIndex = (currentIndex + 1) % effects.length;
    setEffect(effects[nextIndex].key);
  };

  const currentEffect = effects.find(e => e.key === effect);
  const CurrentIcon = currentEffect?.icon || Sparkles;

  return (
    <>
      {/* Background Effect Layer */}
      <div className="fixed inset-0 -z-10 pointer-events-none select-none overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={effect}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            {effect === "quantum" && <QuantumParticles />}
            {effect === "vortex" && <CosmicVortex />}
            {effect === "stars" && <ParallaxStars />}
            {effect === "holo" && <HoloHexGrid />}
            {effect === "neuron" && <NeuronGrid />}
            {effect === "matrix" && <MatrixRain />}
            {effect === "water" && <WaterDroplets />}
            {effect === "bubbles" && <IridescentBubbles />}
          </motion.div>
        </AnimatePresence>
      </div>
      
      {/* Effect Selector Panel */}
      <AnimatePresence>
        {showPanel && (
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className="fixed bottom-20 right-4 z-50 glass-epic rounded-2xl p-4 w-64"
          >
            <h4 className="text-sm font-bold mb-3 text-center bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Efectos Visuales TAMV
            </h4>
            <div className="grid grid-cols-3 gap-2">
              {effects.map((e) => {
                const Icon = e.icon;
                const isActive = effect === e.key;
                return (
                  <motion.button
                    key={e.key}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      setEffect(e.key);
                      setShowPanel(false);
                    }}
                    className={`p-3 rounded-xl flex flex-col items-center gap-1 transition-all ${
                      isActive 
                        ? "bg-primary/30 border-2 border-primary shadow-lg shadow-primary/30" 
                        : "bg-background/50 border border-border/50 hover:border-primary/50"
                    }`}
                  >
                    <Icon className={`h-5 w-5 ${isActive ? "text-primary" : "text-muted-foreground"}`} />
                    <span className="text-[10px] font-medium">{e.title}</span>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Effect Toggle Button */}
      <motion.div
        className="fixed bottom-4 right-4 z-50"
        whileHover={{ scale: 1.05 }}
      >
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowPanel(!showPanel)}
          onDoubleClick={cycleEffect}
          className="glass-epic ring-2 ring-primary/30 backdrop-blur-2xl transition-all hover:ring-primary/50 px-4 py-2"
          title={`Efecto: ${currentEffect?.title} - Click para panel, doble click para cambiar`}
        >
          <CurrentIcon className="h-4 w-4 mr-2 text-primary" />
          <span className="text-xs font-medium">{currentEffect?.title}</span>
        </Button>
      </motion.div>
    </>
  );
};
