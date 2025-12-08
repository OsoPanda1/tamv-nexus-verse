import { useEffect, useRef } from "react";

interface Hexagon {
  x: number;
  y: number;
  size: number;
  rotation: number;
  hue: number;
  pulsePhase: number;
  intensity: number;
}

export const HoloHexGrid = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const hexagons: Hexagon[] = [];
    let animationId: number;
    let time = 0;
    let mouseX = canvas.width / 2;
    let mouseY = canvas.height / 2;

    const hexSize = 60;
    const hexHeight = hexSize * Math.sqrt(3);
    
    // Create hex grid
    for (let row = -1; row < canvas.height / hexHeight + 2; row++) {
      for (let col = -1; col < canvas.width / (hexSize * 1.5) + 2; col++) {
        const offset = row % 2 === 0 ? 0 : hexSize * 0.75;
        hexagons.push({
          x: col * hexSize * 1.5 + offset,
          y: row * hexHeight * 0.5,
          size: hexSize,
          rotation: 0,
          hue: 200 + Math.random() * 40,
          pulsePhase: Math.random() * Math.PI * 2,
          intensity: Math.random() * 0.5 + 0.3,
        });
      }
    }

    const drawHexagon = (hex: Hexagon, glowIntensity: number) => {
      ctx.save();
      ctx.translate(hex.x, hex.y);
      ctx.rotate(hex.rotation);

      const points: [number, number][] = [];
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i - Math.PI / 6;
        points.push([
          Math.cos(angle) * hex.size * 0.4,
          Math.sin(angle) * hex.size * 0.4,
        ]);
      }

      // Glow effect
      ctx.shadowBlur = 20 * glowIntensity;
      ctx.shadowColor = `hsla(${hex.hue}, 100%, 60%, ${glowIntensity})`;

      // Hexagon border
      ctx.strokeStyle = `hsla(${hex.hue}, 100%, 70%, ${glowIntensity * 0.8})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(points[0][0], points[0][1]);
      for (let i = 1; i < 6; i++) {
        ctx.lineTo(points[i][0], points[i][1]);
      }
      ctx.closePath();
      ctx.stroke();

      // Inner fill with gradient
      const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, hex.size * 0.4);
      gradient.addColorStop(0, `hsla(${hex.hue}, 100%, 60%, ${glowIntensity * 0.2})`);
      gradient.addColorStop(0.7, `hsla(${hex.hue}, 100%, 50%, ${glowIntensity * 0.1})`);
      gradient.addColorStop(1, "transparent");
      
      ctx.fillStyle = gradient;
      ctx.fill();

      // Energy lines connecting to center
      ctx.strokeStyle = `hsla(${hex.hue + 20}, 100%, 80%, ${glowIntensity * 0.5})`;
      ctx.lineWidth = 0.5;
      for (let i = 0; i < 6; i++) {
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(points[i][0] * 0.7, points[i][1] * 0.7);
        ctx.stroke();
      }

      ctx.restore();
    };

    const draw = () => {
      time += 0.016;

      // Dark background with subtle gradient
      const bgGradient = ctx.createRadialGradient(
        mouseX, mouseY, 0,
        canvas.width / 2, canvas.height / 2, canvas.width
      );
      bgGradient.addColorStop(0, "hsla(220, 50%, 8%, 0.1)");
      bgGradient.addColorStop(1, "hsla(240, 50%, 4%, 0.1)");
      ctx.fillStyle = bgGradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw connecting lines between nearby hexagons
      ctx.strokeStyle = "hsla(200, 100%, 50%, 0.05)";
      ctx.lineWidth = 0.5;
      
      hexagons.forEach((hex) => {
        const distToMouse = Math.sqrt(
          Math.pow(hex.x - mouseX, 2) + Math.pow(hex.y - mouseY, 2)
        );
        
        const proximityBoost = Math.max(0, 1 - distToMouse / 300) * 0.5;
        const pulse = Math.sin(time * 2 + hex.pulsePhase) * 0.3 + 0.7;
        const waveEffect = Math.sin(time + hex.x * 0.01 + hex.y * 0.01) * 0.2 + 0.8;
        
        const glowIntensity = (hex.intensity + proximityBoost) * pulse * waveEffect;

        hex.rotation = Math.sin(time * 0.5 + hex.pulsePhase) * 0.05;
        hex.hue = 200 + Math.sin(time * 0.3 + hex.x * 0.01) * 20;

        drawHexagon(hex, glowIntensity);
      });

      // Draw energy waves emanating from mouse
      const numWaves = 3;
      for (let w = 0; w < numWaves; w++) {
        const waveRadius = ((time * 100 + w * 100) % 400);
        const waveOpacity = Math.max(0, 1 - waveRadius / 400) * 0.3;
        
        ctx.strokeStyle = `hsla(200, 100%, 70%, ${waveOpacity})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(mouseX, mouseY, waveRadius, 0, Math.PI * 2);
        ctx.stroke();
      }

      animationId = requestAnimationFrame(draw);
    };

    draw();

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
    />
  );
};
