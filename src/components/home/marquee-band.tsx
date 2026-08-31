"use client";

import { motion } from "framer-motion";
import { usePerformance } from "@/components/providers/performance-provider";

type MarqueeBandProps = {
  text: string;
  speed?: number;
  className?: string;
  variant?: "default" | "muted" | "accent";
};

const variantStyles = {
  default: "text-zinc-500",
  muted: "text-zinc-700",
  accent: "text-zinc-300",
};

export function MarqueeBand({
  text,
  speed = 28,
  className = "",
  variant = "default",
}: MarqueeBandProps) {
  const { enableInfiniteAnimations } = usePerformance();
  const items = Array.from({ length: 10 }, (_, i) => `${text} — ${i}`);

  if (!enableInfiniteAnimations) {
    const parts = text.split("·").map((s) => s.trim());
    return (
      <div
        className={`border-y border-zinc-900 bg-[#050505] px-6 py-5 ${className}`}
        aria-hidden
      >
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          {parts.map((part, i) => (
            <span key={part} className="flex items-center gap-4">
              <span
                className={`font-display text-lg uppercase tracking-tight sm:text-xl ${variantStyles[variant]}`}
              >
                {part}
              </span>
              {i < parts.length - 1 && (
                <span className="h-1 w-1 rounded-full bg-zinc-800" aria-hidden />
              )}
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      className={`overflow-hidden border-y border-zinc-900 bg-[#050505] py-4 sm:py-5 ${className}`}
      aria-hidden
    >
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: speed, repeat: Infinity, ease: "linear" }}
        className="flex w-max items-center whitespace-nowrap"
      >
        {[...items, ...items].map((_, i) => (
          <span
            key={i}
            className={`mx-6 font-display text-[clamp(1.75rem,5vw,3.5rem)] uppercase tracking-tight sm:mx-10 ${variantStyles[variant]}`}
          >
            {text}
            <span className="mx-6 text-zinc-800">/</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
