import { useEffect, useRef } from "react";

interface Bubble {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  hue: number;
}

export const IridescentBubbles = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const bubbles: Bubble[] = [];
    let animationId: number;

    // Create initial bubbles
    for (let i = 0; i < 15; i++) {
      bubbles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        radius: Math.random() * 50 + 30,
        hue: Math.random() * 360,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      bubbles.forEach((bubble) => {
        bubble.x += bubble.vx;
        bubble.y += bubble.vy;
        bubble.hue = (bubble.hue + 0.5) % 360;

        // Bounce off walls
        if (bubble.x < bubble.radius || bubble.x > canvas.width - bubble.radius) {
          bubble.vx *= -1;
        }
        if (bubble.y < bubble.radius || bubble.y > canvas.height - bubble.radius) {
          bubble.vy *= -1;
        }

        // Draw bubble with iridescent effect
        const gradient = ctx.createRadialGradient(
          bubble.x - bubble.radius / 3,
          bubble.y - bubble.radius / 3,
          0,
          bubble.x,
          bubble.y,
          bubble.radius
        );

        gradient.addColorStop(0, `hsla(${bubble.hue}, 100%, 80%, 0.8)`);
        gradient.addColorStop(0.5, `hsla(${(bubble.hue + 60) % 360}, 100%, 70%, 0.6)`);
        gradient.addColorStop(1, `hsla(${(bubble.hue + 120) % 360}, 100%, 60%, 0.3)`);

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(bubble.x, bubble.y, bubble.radius, 0, Math.PI * 2);
        ctx.fill();

        // Add highlight
        const highlight = ctx.createRadialGradient(
          bubble.x - bubble.radius / 3,
          bubble.y - bubble.radius / 3,
          0,
          bubble.x - bubble.radius / 3,
          bubble.y - bubble.radius / 3,
          bubble.radius / 2
        );
        highlight.addColorStop(0, "rgba(255, 255, 255, 0.8)");
        highlight.addColorStop(1, "rgba(255, 255, 255, 0)");

        ctx.fillStyle = highlight;
        ctx.beginPath();
        ctx.arc(
          bubble.x - bubble.radius / 3,
          bubble.y - bubble.radius / 3,
          bubble.radius / 2,
          0,
          Math.PI * 2
        );
        ctx.fill();
      });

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
      className="fixed inset-0 pointer-events-none z-0 opacity-40"
    />
  );
};
