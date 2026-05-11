"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CursorGlow() {
  const [position, setPosition] = useState({ x: -200, y: -200 });

  useEffect(() => {
    const handleMove = (event: PointerEvent) => {
      setPosition({ x: event.clientX, y: event.clientY });
    };

    window.addEventListener("pointermove", handleMove);
    return () => window.removeEventListener("pointermove", handleMove);
  }, []);

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-50 hidden h-64 w-64 rounded-full bg-cyan-300/10 blur-3xl lg:block"
      animate={{ x: position.x - 128, y: position.y - 128 }}
      transition={{ type: "spring", stiffness: 90, damping: 24, mass: 0.35 }}
    />
  );
}
