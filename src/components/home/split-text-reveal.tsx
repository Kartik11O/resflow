"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { usePerformance } from "@/components/providers/performance-provider";

type SplitTextRevealProps = {
  text: string;
  className?: string;
  mode?: "letters" | "words";
  delay?: number;
  stagger?: number;
  as?: "span" | "h2" | "h3" | "p";
  startVisible?: boolean;
};

export function SplitTextReveal({
  text,
  className = "",
  mode = "words",
  delay = 0,
  stagger = 0.04,
  as: Tag = "span",
  startVisible = false,
}: SplitTextRevealProps) {
  const { isPhone } = usePerformance();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-12%" });
  const visible = startVisible || inView;

  if (isPhone) {
    return (
      <Tag ref={ref as never} className={className}>
        {text}
      </Tag>
    );
  }

  const parts =
    mode === "letters"
      ? text.split("")
      : text.split(" ").map((word, i, arr) => (i < arr.length - 1 ? `${word} ` : word));

  return (
    <Tag ref={ref as never} className={className} aria-label={text}>
      {parts.map((part, i) => (
        <span key={`${part}-${i}`} className="inline-block overflow-hidden align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: "115%", opacity: 0 }}
            animate={visible ? { y: 0, opacity: 1 } : { y: "115%", opacity: 0 }}
            transition={{
              delay: delay + i * stagger,
              duration: 0.75,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {part === " " ? "\u00A0" : part}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
