import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  angle: number;
  radius: number;
  speed: number;
  hue: number;
  size: number;
  trail: { x: number; y: number; alpha: number }[];
}

export const CosmicVortex = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: Particle[] = [];
    let animationId: number;
    let time = 0;
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    // Create spiral particles
    for (let i = 0; i < 200; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.random() * Math.min(canvas.width, canvas.height) * 0.4 + 50;
      particles.push({
        x: centerX + Math.cos(angle) * radius,
        y: centerY + Math.sin(angle) * radius,
        angle,
        radius,
        speed: 0.002 + Math.random() * 0.003,
        hue: 200 + Math.random() * 80,
        size: Math.random() * 3 + 1,
        trail: [],
      });
    }

    const draw = () => {
      time += 0.016;

      // Dark vortex background
      ctx.fillStyle = "rgba(0, 0, 0, 0.03)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Central glow
      const centralGlow = ctx.createRadialGradient(
        centerX, centerY, 0,
        centerX, centerY, 200
      );
      centralGlow.addColorStop(0, `hsla(280, 100%, 60%, 0.1)`);
      centralGlow.addColorStop(0.5, `hsla(240, 100%, 50%, 0.05)`);
      centralGlow.addColorStop(1, "transparent");
      ctx.fillStyle = centralGlow;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Update and draw particles
      particles.forEach((particle) => {
        // Spiral motion
        particle.angle += particle.speed * (1 + (300 - particle.radius) / 500);
        particle.radius -= 0.1;
        
        // Reset if too close to center
        if (particle.radius < 20) {
          particle.radius = Math.min(canvas.width, canvas.height) * 0.4 + Math.random() * 100;
          particle.angle = Math.random() * Math.PI * 2;
          particle.trail = [];
        }

        // Calculate position
        const x = centerX + Math.cos(particle.angle) * particle.radius;
        const y = centerY + Math.sin(particle.angle) * particle.radius;

        // Update trail
        particle.trail.unshift({ x, y, alpha: 1 });
        if (particle.trail.length > 20) particle.trail.pop();
        particle.trail.forEach((point) => { point.alpha *= 0.9; });

        // Draw trail
        if (particle.trail.length > 1) {
          ctx.beginPath();
          ctx.moveTo(particle.trail[0].x, particle.trail[0].y);
          
          for (let i = 1; i < particle.trail.length; i++) {
            const point = particle.trail[i];
            ctx.lineTo(point.x, point.y);
          }

          const gradient = ctx.createLinearGradient(
            particle.trail[0].x, particle.trail[0].y,
            particle.trail[particle.trail.length - 1].x, particle.trail[particle.trail.length - 1].y
          );
          gradient.addColorStop(0, `hsla(${particle.hue}, 100%, 70%, 0.8)`);
          gradient.addColorStop(1, "transparent");

          ctx.strokeStyle = gradient;
          ctx.lineWidth = particle.size;
          ctx.lineCap = "round";
          ctx.stroke();
        }

        // Draw particle head
        const headGlow = ctx.createRadialGradient(x, y, 0, x, y, particle.size * 4);
        headGlow.addColorStop(0, `hsla(${particle.hue}, 100%, 90%, 1)`);
        headGlow.addColorStop(0.5, `hsla(${particle.hue}, 100%, 70%, 0.5)`);
        headGlow.addColorStop(1, "transparent");

        ctx.fillStyle = headGlow;
        ctx.beginPath();
        ctx.arc(x, y, particle.size * 4, 0, Math.PI * 2);
        ctx.fill();

        particle.x = x;
        particle.y = y;
        particle.hue = (particle.hue + 0.1) % 360;
      });

      // Draw central singularity
      const singularity = ctx.createRadialGradient(
        centerX, centerY, 0,
        centerX, centerY, 50
      );
      singularity.addColorStop(0, "hsla(280, 100%, 10%, 1)");
      singularity.addColorStop(0.7, "hsla(260, 100%, 30%, 0.5)");
      singularity.addColorStop(1, "transparent");

      ctx.fillStyle = singularity;
      ctx.beginPath();
      ctx.arc(centerX, centerY, 50, 0, Math.PI * 2);
      ctx.fill();

      // Event horizon ring
      ctx.strokeStyle = `hsla(280, 100%, 60%, ${0.3 + Math.sin(time * 2) * 0.2})`;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(centerX, centerY, 25 + Math.sin(time * 3) * 5, 0, Math.PI * 2);
      ctx.stroke();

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
      className="fixed inset-0 pointer-events-none z-0"
    />
  );
};
