"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export function AnimatedParticles() {
  const [dots, setDots] = useState<number[]>([]);

  useEffect(() => {
    setDots(Array.from({ length: 50 }, (_, i) => i));
  }, []);

  if (dots.length === 0) return null;

  return (
    <div className="absolute inset-0 overflow-hidden opacity-20 pointer-events-none">
      {dots.map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-[6px] h-[6px] rounded-full bg-yellow-400/80 blur-[2px]"
          initial={{
            x: Math.random() * 1000 - 500,
            y: Math.random() * 700 - 350,
            scale: Math.random() * 0.5 + 0.5,
          }}
          animate={{
            y: [0, Math.random() * -60],
            opacity: [0.4, 0.9, 0.4],
          }}
          transition={{
            duration: 3 + Math.random() * 3,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        />
      ))}
    </div>
  );
}
