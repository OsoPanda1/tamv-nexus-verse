import { useState } from "react";
import { MatrixRain } from "./MatrixRain";
import { WaterDroplets } from "./WaterDroplets";
import { IridescentBubbles } from "./IridescentBubbles";
import { Button } from "./ui/button";
import { Sparkles } from "lucide-react";

type EffectType = "matrix" | "water" | "bubbles" | "none";

export const BackgroundEffects = () => {
  const [effect, setEffect] = useState<EffectType>("matrix");

  const cycleEffect = () => {
    const effects: EffectType[] = ["matrix", "water", "bubbles", "none"];
    const currentIndex = effects.indexOf(effect);
    const nextIndex = (currentIndex + 1) % effects.length;
    setEffect(effects[nextIndex]);
  };

  return (
    <>
      {effect === "matrix" && <MatrixRain />}
      {effect === "water" && <WaterDroplets />}
      {effect === "bubbles" && <IridescentBubbles />}
      
      <Button
        variant="outline"
        size="icon"
        onClick={cycleEffect}
        className="fixed bottom-4 right-4 z-50 glass-tamv"
        title="Cambiar efecto de fondo"
      >
        <Sparkles className="h-4 w-4" />
      </Button>
    </>
  );
};
