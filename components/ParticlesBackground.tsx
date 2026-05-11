"use client";

import { motion } from "framer-motion";

const particles = Array.from({ length: 34 }, (_, index) => ({
  id: index,
  left: `${(index * 37) % 100}%`,
  top: `${(index * 53) % 100}%`,
  size: 2 + (index % 4),
  delay: (index % 9) * 0.35,
  duration: 7 + (index % 6),
}));

export default function ParticlesBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="soft-grid absolute inset-0 opacity-70" />
      <motion.div
        animate={{ x: [0, 26, -12, 0], y: [0, -18, 18, 0], scale: [1, 1.08, 0.98, 1] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-[-8rem] top-16 h-96 w-96 rounded-full bg-violet-600/24 blur-3xl"
      />
      <motion.div
        animate={{ x: [0, -18, 24, 0], y: [0, 22, -14, 0], scale: [1, 0.95, 1.12, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[-10rem] top-28 h-[30rem] w-[30rem] rounded-full bg-cyan-500/16 blur-3xl"
      />
      <motion.div
        animate={{ x: [0, 16, -22, 0], y: [0, -24, 12, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[-14rem] left-1/3 h-[34rem] w-[34rem] rounded-full bg-blue-700/16 blur-3xl"
      />
      {particles.map((particle) => (
        <motion.span
          key={particle.id}
          className="absolute rounded-full bg-white/60 shadow-[0_0_16px_rgba(255,255,255,0.5)]"
          style={{
            left: particle.left,
            top: particle.top,
            height: particle.size,
            width: particle.size,
          }}
          animate={{ opacity: [0.15, 0.85, 0.2], y: [0, -28, 0] }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
