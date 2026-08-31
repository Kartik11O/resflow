"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { scrollSpring } from "@/lib/motion";

export function ScrollParallaxLayers() {
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, scrollSpring);

  const y1 = useTransform(smooth, [0, 1], [0, -400]);
  const y2 = useTransform(smooth, [0, 1], [0, -250]);
  const y3 = useTransform(smooth, [0, 1], [0, -600]);
  const rotate1 = useTransform(smooth, [0, 1], [0, 180]);
  const scale1 = useTransform(smooth, [0, 0.5, 1], [1, 1.3, 0.8]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <motion.div
        style={{ y: y1, scale: scale1 }}
        className="absolute -left-32 top-[10%] h-96 w-96 rounded-full bg-zinc-800/20 blur-3xl"
      />
      <motion.div
        style={{ y: y2, rotate: rotate1 }}
        className="absolute -right-24 top-[40%] h-72 w-72 rounded-full bg-white/[0.03] blur-3xl"
      />
      <motion.div
        style={{ y: y3 }}
        className="absolute left-1/2 top-[70%] h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-zinc-700/10 blur-3xl"
      />
    </div>
  );
}
