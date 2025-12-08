import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  z: number;
  radius: number;
  hue: number;
  brightness: number;
  twinkleSpeed: number;
  twinklePhase: number;
}

interface Nebula {
  x: number;
  y: number;
  radius: number;
  hue: number;
  opacity: number;
}

export const ParallaxStars = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const stars: Star[] = [];
    const nebulae: Nebula[] = [];
    let animationId: number;
    let mouseX = canvas.width / 2;
    let mouseY = canvas.height / 2;
    let time = 0;

    // Create nebulae (background gas clouds)
    for (let i = 0; i < 5; i++) {
      nebulae.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 300 + 200,
        hue: Math.random() * 60 + 200, // Purple/blue range
        opacity: Math.random() * 0.1 + 0.05,
      });
    }

    // Create stars at different depths
    for (let i = 0; i < 400; i++) {
      const z = Math.random() * 3 + 0.5;
      stars.push({
        x: Math.random() * canvas.width * 2 - canvas.width / 2,
        y: Math.random() * canvas.height * 2 - canvas.height / 2,
        z,
        radius: (Math.random() * 2 + 0.5) / z,
        hue: Math.random() * 60 + 180,
        brightness: Math.random() * 0.5 + 0.5,
        twinkleSpeed: Math.random() * 0.05 + 0.02,
        twinklePhase: Math.random() * Math.PI * 2,
      });
    }

    const draw = () => {
      time += 0.016;
      
      // Create deep space background
      const bgGradient = ctx.createRadialGradient(
        canvas.width / 2, canvas.height / 2, 0,
        canvas.width / 2, canvas.height / 2, canvas.width
      );
      bgGradient.addColorStop(0, "hsl(240, 50%, 5%)");
      bgGradient.addColorStop(0.5, "hsl(250, 40%, 3%)");
      bgGradient.addColorStop(1, "hsl(260, 30%, 1%)");
      ctx.fillStyle = bgGradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw nebulae
      nebulae.forEach((nebula) => {
        const gradient = ctx.createRadialGradient(
          nebula.x, nebula.y, 0,
          nebula.x, nebula.y, nebula.radius
        );
        gradient.addColorStop(0, `hsla(${nebula.hue}, 80%, 50%, ${nebula.opacity})`);
        gradient.addColorStop(0.5, `hsla(${nebula.hue + 30}, 70%, 40%, ${nebula.opacity * 0.5})`);
        gradient.addColorStop(1, "transparent");

        ctx.fillStyle = gradient;
        ctx.fillRect(nebula.x - nebula.radius, nebula.y - nebula.radius, nebula.radius * 2, nebula.radius * 2);
        
        // Animate nebula
        nebula.x += Math.sin(time * 0.1) * 0.3;
        nebula.y += Math.cos(time * 0.15) * 0.2;
      });

      // Calculate parallax offset based on mouse
      const parallaxX = (mouseX - canvas.width / 2) * 0.02;
      const parallaxY = (mouseY - canvas.height / 2) * 0.02;

      // Draw stars with parallax and twinkling
      stars.forEach((star) => {
        const parallaxFactor = 1 / star.z;
        const screenX = star.x + parallaxX * parallaxFactor;
        const screenY = star.y + parallaxY * parallaxFactor;

        // Twinkling effect
        const twinkle = Math.sin(time * star.twinkleSpeed * 60 + star.twinklePhase) * 0.3 + 0.7;
        const alpha = star.brightness * twinkle;

        // Star glow
        const glowRadius = star.radius * 4;
        const glowGradient = ctx.createRadialGradient(
          screenX, screenY, 0,
          screenX, screenY, glowRadius
        );
        glowGradient.addColorStop(0, `hsla(${star.hue}, 100%, 90%, ${alpha * 0.8})`);
        glowGradient.addColorStop(0.3, `hsla(${star.hue}, 100%, 70%, ${alpha * 0.4})`);
        glowGradient.addColorStop(1, "transparent");

        ctx.fillStyle = glowGradient;
        ctx.beginPath();
        ctx.arc(screenX, screenY, glowRadius, 0, Math.PI * 2);
        ctx.fill();

        // Star core
        ctx.fillStyle = `hsla(${star.hue}, 100%, 95%, ${alpha})`;
        ctx.beginPath();
        ctx.arc(screenX, screenY, star.radius, 0, Math.PI * 2);
        ctx.fill();

        // Occasional shooting star effect
        if (Math.random() > 0.9999) {
          const trailLength = 100;
          const gradient = ctx.createLinearGradient(
            screenX, screenY,
            screenX - trailLength, screenY + trailLength / 2
          );
          gradient.addColorStop(0, `hsla(${star.hue}, 100%, 90%, 0.8)`);
          gradient.addColorStop(1, "transparent");
          
          ctx.strokeStyle = gradient;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(screenX, screenY);
          ctx.lineTo(screenX - trailLength, screenY + trailLength / 2);
          ctx.stroke();
        }
      });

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
      style={{ mixBlendMode: "screen" }}
    />
  );
};
