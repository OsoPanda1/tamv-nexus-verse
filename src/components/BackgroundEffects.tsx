import { useState } from "react";
import { MatrixRain } from "./MatrixRain";
import { WaterDroplets } from "./WaterDroplets";
import { IridescentBubbles } from "./IridescentBubbles";
import { QuantumParticles } from "./QuantumParticles";
import { Button } from "./ui/button";
import { Sparkles } from "lucide-react";

type EffectType = "matrix" | "water" | "bubbles" | "quantum" | "none";

export const BackgroundEffects = () => {
  const [effect, setEffect] = useState<EffectType>("quantum");

  const cycleEffect = () => {
    const effects: EffectType[] = ["quantum", "matrix", "water", "bubbles", "none"];
    const currentIndex = effects.indexOf(effect);
    const nextIndex = (currentIndex + 1) % effects.length;
    setEffect(effects[nextIndex]);
  };

  const effectNames = {
    quantum: "Quantum",
    matrix: "Matrix",
    water: "Water",
    bubbles: "Bubbles",
    none: "None"
  };

  return (
    <>
      {effect === "quantum" && <QuantumParticles />}
      {effect === "matrix" && <MatrixRain />}
      {effect === "water" && <WaterDroplets />}
      {effect === "bubbles" && <IridescentBubbles />}
      
      <Button
        variant="outline"
        size="sm"
        onClick={cycleEffect}
        className="fixed bottom-4 right-4 z-50 glass-tamv hover:scale-105 transition-transform"
        title={`Efecto actual: ${effectNames[effect]}`}
      >
        <Sparkles className="h-4 w-4 mr-2" />
        <span className="text-xs">{effectNames[effect]}</span>
      </Button>
    </>
  );
};
