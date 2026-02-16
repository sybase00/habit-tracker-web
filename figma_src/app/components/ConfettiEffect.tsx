import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface Particle {
  id: number;
  x: number;
  y: number;
  color: string;
  rotation: number;
  scale: number;
}

interface ConfettiEffectProps {
  trigger: boolean;
  onComplete?: () => void;
}

const COLORS = ["#9b8fb8", "#a8c9a8", "#f3c5a8", "#b8d4e8", "#e8c1c1"];

export function ConfettiEffect({ trigger, onComplete }: ConfettiEffectProps) {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    if (trigger) {
      const newParticles: Particle[] = [];
      for (let i = 0; i < 20; i++) {
        newParticles.push({
          id: Date.now() + i,
          x: (Math.random() - 0.5) * 200,
          y: -50 - Math.random() * 100,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          rotation: Math.random() * 360,
          scale: 0.5 + Math.random() * 0.5,
        });
      }
      setParticles(newParticles);

      const timer = setTimeout(() => {
        setParticles([]);
        onComplete?.();
      }, 1200);

      return () => clearTimeout(timer);
    }
  }, [trigger, onComplete]);

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      <AnimatePresence>
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute top-1/2 left-1/2 w-2 h-2 rounded-full"
            style={{
              backgroundColor: particle.color,
            }}
            initial={{
              x: 0,
              y: 0,
              opacity: 1,
              scale: particle.scale,
              rotate: particle.rotation,
            }}
            animate={{
              x: particle.x,
              y: particle.y + 300,
              opacity: 0,
              rotate: particle.rotation + 180,
            }}
            transition={{
              duration: 1.2,
              ease: "easeOut",
            }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
