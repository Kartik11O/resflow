"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

const line = "Crafting digital experiences that feel effortless";

export function ScrollTextBridge() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const x = useTransform(smooth, [0, 0.5, 1], ["10%", "0%", "-10%"]);
  const letterSpacing = useTransform(smooth, [0, 0.5, 1], ["0.05em", "0.25em", "0.05em"]);
  const opacity = useTransform(smooth, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const scale = useTransform(smooth, [0, 0.5, 1], [0.92, 1, 0.92]);

  return (
    <div ref={ref} className="relative h-[60vh] overflow-hidden">
      <motion.div
        style={{ opacity, scale }}
        className="sticky top-0 flex h-screen items-center justify-center px-6"
      >
        <motion.p
          style={{ x, letterSpacing }}
          className="max-w-4xl text-center text-sm font-medium uppercase leading-relaxed text-zinc-500 sm:text-base md:text-lg"
        >
          {line}
        </motion.p>
      </motion.div>
    </div>
  );
}
