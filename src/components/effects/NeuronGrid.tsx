import { useEffect, useRef } from "react";

interface Neuron {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  pulsePhase: number;
  hue: number;
  connections: number[];
  energy: number;
}

interface Synapse {
  from: number;
  to: number;
  strength: number;
  pulse: number;
}

export const NeuronGrid = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const neurons: Neuron[] = [];
    const synapses: Synapse[] = [];
    let animationId: number;
    let time = 0;
    let mouseX = canvas.width / 2;
    let mouseY = canvas.height / 2;

    // Create neurons
    const neuronCount = 80;
    for (let i = 0; i < neuronCount; i++) {
      neurons.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        radius: Math.random() * 4 + 3,
        pulsePhase: Math.random() * Math.PI * 2,
        hue: 180 + Math.random() * 60,
        connections: [],
        energy: Math.random(),
      });
    }

    // Create synaptic connections
    const connectionDistance = 200;
    for (let i = 0; i < neurons.length; i++) {
      for (let j = i + 1; j < neurons.length; j++) {
        const dist = Math.sqrt(
          Math.pow(neurons[i].x - neurons[j].x, 2) +
          Math.pow(neurons[i].y - neurons[j].y, 2)
        );
        if (dist < connectionDistance && Math.random() > 0.7) {
          neurons[i].connections.push(j);
          neurons[j].connections.push(i);
          synapses.push({
            from: i,
            to: j,
            strength: 1 - dist / connectionDistance,
            pulse: Math.random(),
          });
        }
      }
    }

    const drawNeuron = (neuron: Neuron, index: number) => {
      const pulse = Math.sin(time * 3 + neuron.pulsePhase) * 0.3 + 0.7;
      const distToMouse = Math.sqrt(
        Math.pow(neuron.x - mouseX, 2) + Math.pow(neuron.y - mouseY, 2)
      );
      const mouseInfluence = Math.max(0, 1 - distToMouse / 200);
      
      const glowIntensity = (pulse + mouseInfluence * 0.5) * neuron.energy;

      // Outer glow
      const glowGradient = ctx.createRadialGradient(
        neuron.x, neuron.y, 0,
        neuron.x, neuron.y, neuron.radius * 6
      );
      glowGradient.addColorStop(0, `hsla(${neuron.hue}, 100%, 70%, ${glowIntensity * 0.6})`);
      glowGradient.addColorStop(0.5, `hsla(${neuron.hue}, 100%, 60%, ${glowIntensity * 0.2})`);
      glowGradient.addColorStop(1, "transparent");

      ctx.fillStyle = glowGradient;
      ctx.beginPath();
      ctx.arc(neuron.x, neuron.y, neuron.radius * 6, 0, Math.PI * 2);
      ctx.fill();

      // Core with gradient
      const coreGradient = ctx.createRadialGradient(
        neuron.x - neuron.radius * 0.3, neuron.y - neuron.radius * 0.3, 0,
        neuron.x, neuron.y, neuron.radius
      );
      coreGradient.addColorStop(0, `hsla(${neuron.hue}, 100%, 90%, ${glowIntensity})`);
      coreGradient.addColorStop(0.7, `hsla(${neuron.hue}, 100%, 70%, ${glowIntensity * 0.8})`);
      coreGradient.addColorStop(1, `hsla(${neuron.hue}, 100%, 50%, ${glowIntensity * 0.5})`);

      ctx.fillStyle = coreGradient;
      ctx.beginPath();
      ctx.arc(neuron.x, neuron.y, neuron.radius * (1 + mouseInfluence * 0.3), 0, Math.PI * 2);
      ctx.fill();

      // Dendrite spikes
      if (mouseInfluence > 0.3) {
        const spikeCount = 6;
        for (let i = 0; i < spikeCount; i++) {
          const angle = (Math.PI * 2 / spikeCount) * i + time;
          const spikeLength = neuron.radius * 2 * mouseInfluence;
          
          ctx.strokeStyle = `hsla(${neuron.hue}, 100%, 80%, ${mouseInfluence * 0.5})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(neuron.x, neuron.y);
          ctx.lineTo(
            neuron.x + Math.cos(angle) * spikeLength,
            neuron.y + Math.sin(angle) * spikeLength
          );
          ctx.stroke();
        }
      }
    };

    const drawSynapse = (synapse: Synapse) => {
      const from = neurons[synapse.from];
      const to = neurons[synapse.to];
      
      synapse.pulse = (synapse.pulse + 0.02) % 1;
      
      const dist = Math.sqrt(
        Math.pow(from.x - to.x, 2) + Math.pow(from.y - to.y, 2)
      );
      
      if (dist > connectionDistance * 1.5) return;

      const alpha = synapse.strength * 0.4 * (1 - dist / (connectionDistance * 1.5));
      
      // Draw connection line
      const gradient = ctx.createLinearGradient(from.x, from.y, to.x, to.y);
      gradient.addColorStop(0, `hsla(${from.hue}, 100%, 60%, ${alpha})`);
      gradient.addColorStop(0.5, `hsla(${(from.hue + to.hue) / 2}, 100%, 70%, ${alpha * 1.5})`);
      gradient.addColorStop(1, `hsla(${to.hue}, 100%, 60%, ${alpha})`);

      ctx.strokeStyle = gradient;
      ctx.lineWidth = synapse.strength * 2;
      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(to.x, to.y);
      ctx.stroke();

      // Traveling pulse
      const pulseX = from.x + (to.x - from.x) * synapse.pulse;
      const pulseY = from.y + (to.y - from.y) * synapse.pulse;
      
      ctx.fillStyle = `hsla(${(from.hue + to.hue) / 2}, 100%, 80%, ${alpha * 2})`;
      ctx.beginPath();
      ctx.arc(pulseX, pulseY, 3, 0, Math.PI * 2);
      ctx.fill();
    };

    const draw = () => {
      time += 0.016;

      // Semi-transparent background for trail effect
      ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Update neuron positions
      neurons.forEach((neuron) => {
        // Attraction to mouse
        const dx = mouseX - neuron.x;
        const dy = mouseY - neuron.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < 300 && dist > 50) {
          neuron.vx += (dx / dist) * 0.01;
          neuron.vy += (dy / dist) * 0.01;
        }

        // Apply velocity
        neuron.x += neuron.vx;
        neuron.y += neuron.vy;

        // Damping
        neuron.vx *= 0.99;
        neuron.vy *= 0.99;

        // Boundary bounce
        if (neuron.x < 0 || neuron.x > canvas.width) neuron.vx *= -1;
        if (neuron.y < 0 || neuron.y > canvas.height) neuron.vy *= -1;

        // Energy fluctuation
        neuron.energy = Math.sin(time + neuron.pulsePhase) * 0.3 + 0.7;
        neuron.hue = 180 + Math.sin(time * 0.5 + neuron.pulsePhase) * 30;
      });

      // Draw synapses first (behind neurons)
      synapses.forEach(drawSynapse);

      // Draw neurons
      neurons.forEach((neuron, index) => drawNeuron(neuron, index));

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
