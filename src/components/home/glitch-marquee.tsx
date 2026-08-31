"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { usePerformance } from "@/components/providers/performance-provider";

const GLITCH_CHARS = "§!?@#%&*+=<>";

type GlitchMarqueeProps = {
  text: string;
  className?: string;
};

export function GlitchMarquee({ text, className = "" }: GlitchMarqueeProps) {
  const { isPhone, enableInfiniteAnimations } = usePerformance();
  const [display, setDisplay] = useState(text);
  const frameRef = useRef(0);

  useEffect(() => {
    if (isPhone || !enableInfiniteAnimations) {
      setDisplay(text);
      return;
    }

    let active = true;

    const tick = () => {
      if (!active) return;

      setDisplay((current) => {
        if (Math.random() < 0.08) return text;

        const chars = current.split("");
        const glitchCount = Math.floor(Math.random() * 3) + 1;

        for (let i = 0; i < glitchCount; i++) {
          const idx = Math.floor(Math.random() * chars.length);
          if (Math.random() < 0.35) {
            chars[idx] =
              GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)] ?? chars[idx];
          }
        }

        return chars.join("");
      });

      frameRef.current = window.setTimeout(tick, 120);
    };

    frameRef.current = window.setTimeout(tick, 120);
    return () => {
      active = false;
      window.clearTimeout(frameRef.current);
    };
  }, [text, isPhone, enableInfiniteAnimations]);

  if (isPhone || !enableInfiniteAnimations) {
    return (
      <div
        className={`border-t border-zinc-900 bg-black px-6 py-6 sm:py-8 ${className}`}
        aria-hidden
      >
        <p className="text-center font-display text-2xl uppercase tracking-tight text-zinc-700 sm:text-3xl">
          {text}
        </p>
      </div>
    );
  }

  const items = Array.from({ length: 8 }, (_, i) => i);
  const duration = 32;

  return (
    <div
      className={`overflow-hidden border-t border-zinc-900 bg-black py-6 sm:py-8 ${className}`}
      aria-hidden
    >
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration, repeat: Infinity, ease: "linear" }}
        className="flex w-max items-center whitespace-nowrap"
      >
        {[...items, ...items].map((_, i) => (
          <span
            key={i}
            className="mx-8 font-display text-[clamp(2rem,6vw,4rem)] uppercase tracking-tight text-zinc-700 sm:mx-12"
          >
            {display}
            <span className="mx-8 text-zinc-900">·</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
