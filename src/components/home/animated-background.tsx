"use client";

import { motion } from "framer-motion";
import { usePerformance } from "@/components/providers/performance-provider";

export function AnimatedBackground() {
  const { enableInfiniteAnimations } = usePerformance();

  if (!enableInfiniteAnimations) {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 left-1/2 h-[320px] w-[320px] -translate-x-1/2 rounded-full bg-white/[0.03]" />
        <div className="absolute top-1/3 -left-24 h-48 w-48 rounded-full bg-zinc-700/10" />
        <div className="absolute bottom-1/4 -right-16 h-56 w-56 rounded-full bg-zinc-600/10" />
      </div>
    );
  }

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute -top-32 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-white/[0.03] blur-3xl"
        animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/3 -left-24 h-64 w-64 rounded-full bg-zinc-700/10 blur-3xl"
        animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-1/4 -right-16 h-72 w-72 rounded-full bg-zinc-600/10 blur-3xl"
        animate={{ x: [0, -30, 0], y: [0, 40, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
