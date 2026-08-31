"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { usePerformance } from "@/components/providers/performance-provider";

export function ScrollProgress() {
  const { isLowEnd } = usePerformance();
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });
  const scaleX = isLowEnd ? scrollYProgress : smooth;

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-gradient-to-r from-zinc-500 via-white to-zinc-500"
      style={{ scaleX }}
    />
  );
}
