"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { fadeUp, scrollTransition, staggerContainer, viewportOnce } from "@/lib/motion";

const words = "I Build Startups, Accelerate Growth, Create Empires.".split(" ");

export function StatementBanner() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const x = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.3, 1, 1, 0.3]);

  return (
    <section ref={ref} className="overflow-hidden border-y border-zinc-900 py-16 sm:py-24">
      <motion.div style={{ x, opacity }}>
        <motion.h2
          variants={staggerContainer(0.05)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="font-display flex flex-wrap justify-center gap-x-[0.25em] gap-y-1 px-6 text-center text-[clamp(2rem,8vw,5.5rem)] leading-[0.95] tracking-tight text-white uppercase"
        >
          {words.map((word, i) => (
            <motion.span
              key={`${word}-${i}`}
              variants={fadeUp}
              transition={{ ...scrollTransition, delay: i * 0.03 }}
              whileHover={{ scale: 1.05, color: "#f0ebe3" }}
              className="inline-block cursor-default"
            >
              {word}
            </motion.span>
          ))}
        </motion.h2>
      </motion.div>
    </section>
  );
}
