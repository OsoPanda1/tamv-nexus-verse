import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

interface EmotionalWaveformProps {
  mood: string;
  intensity?: number;
  isActive?: boolean;
}

export function EmotionalWaveform({
  mood,
  intensity = 0.5,
  isActive = true,
}: EmotionalWaveformProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current || !isActive) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let phase = 0;

    const getMoodColor = (mood: string): string => {
      const colors: Record<string, string> = {
        joy: "#fbbf24",
        love: "#f472b6",
        calm: "#60a5fa",
        excited: "#a78bfa",
        thoughtful: "#818cf8",
        neutral: "#8b5cf6",
      };
      return colors[mood] || colors.neutral;
    };

    const draw = () => {
      const width = canvas.width;
      const height = canvas.height;
      const centerY = height / 2;

      ctx.clearRect(0, 0, width, height);

      // Draw multiple waves for depth
      const waves = 3;
      const color = getMoodColor(mood);

      for (let w = 0; w < waves; w++) {
        ctx.beginPath();
        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        ctx.globalAlpha = 0.3 - w * 0.08;

        for (let x = 0; x < width; x++) {
          const frequency = 0.02 + w * 0.005;
          const amplitude = intensity * 30 * (1 - w * 0.2);
          const y =
            centerY +
            Math.sin(x * frequency + phase + w * 0.5) * amplitude +
            Math.sin(x * frequency * 2 + phase * 1.5) * (amplitude * 0.3);

          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }

        ctx.stroke();
      }

      phase += 0.05;
      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, [mood, intensity, isActive]);

  return (
    <motion.div
      className="w-full h-24 bg-background/50 rounded-lg overflow-hidden border border-primary/20"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <canvas
        ref={canvasRef}
        width={600}
        height={96}
        className="w-full h-full"
      />
    </motion.div>
  );
}
