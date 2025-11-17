import { useEffect, useRef } from "react";

interface Droplet {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  ripples: Array<{ radius: number; opacity: number }>;
}

export const WaterDroplets = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const droplets: Droplet[] = [];
    let animationId: number;

    const createDroplet = () => {
      droplets.push({
        x: Math.random() * canvas.width,
        y: -20,
        vx: (Math.random() - 0.5) * 2,
        vy: Math.random() * 3 + 2,
        radius: Math.random() * 3 + 2,
        ripples: [],
      });
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw droplets
      droplets.forEach((drop, index) => {
        drop.x += drop.vx;
        drop.y += drop.vy;
        drop.vy += 0.2;

        // Draw droplet
        const gradient = ctx.createRadialGradient(
          drop.x,
          drop.y,
          0,
          drop.x,
          drop.y,
          drop.radius
        );
        gradient.addColorStop(0, "rgba(0, 191, 255, 0.9)");
        gradient.addColorStop(1, "rgba(0, 100, 255, 0.3)");

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(drop.x, drop.y, drop.radius, 0, Math.PI * 2);
        ctx.fill();

        // Create ripple on impact
        if (drop.y >= canvas.height - 50) {
          drop.ripples.push({ radius: 0, opacity: 1 });
          droplets.splice(index, 1);
        }

        // Draw ripples
        drop.ripples.forEach((ripple, rIndex) => {
          ripple.radius += 2;
          ripple.opacity -= 0.02;

          ctx.strokeStyle = `rgba(0, 191, 255, ${ripple.opacity})`;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(drop.x, canvas.height - 50, ripple.radius, 0, Math.PI * 2);
          ctx.stroke();

          if (ripple.opacity <= 0) {
            drop.ripples.splice(rIndex, 1);
          }
        });
      });

      if (Math.random() > 0.95) {
        createDroplet();
      }

      animationId = requestAnimationFrame(draw);
    };

    draw();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-30"
    />
  );
};
