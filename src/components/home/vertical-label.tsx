"use client";

import { motion } from "framer-motion";

type VerticalLabelProps = {
  text: string;
  className?: string;
};

export function VerticalLabel({ text, className = "" }: VerticalLabelProps) {
  const letters = text.replace(/\s/g, "").split("");

  return (
    <div
      className={`flex flex-col items-center gap-1 sm:gap-1.5 ${className}`}
      aria-label={text}
    >
      {letters.map((letter, i) => (
        <motion.span
          key={`${letter}-${i}`}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ delay: i * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-[10px] uppercase leading-none tracking-[0.35em] text-zinc-600 sm:text-xs"
        >
          {letter}
        </motion.span>
      ))}
    </div>
  );
}
