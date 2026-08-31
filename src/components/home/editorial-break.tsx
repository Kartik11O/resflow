"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SplitTextReveal } from "@/components/home/split-text-reveal";
import { FloatingShapes } from "@/components/home/floating-shapes";
import { usePerformance } from "@/components/providers/performance-provider";
import { siteContainer } from "@/lib/responsive";

export function EditorialBreak() {
  const { isPhone } = usePerformance();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const opacity = useTransform(scrollYProgress, [0, 0.25, 0.75, 1], [0.4, 1, 1, 0.4]);

  if (isPhone) {
    return (
      <section
        id="perspective"
        className="relative overflow-hidden border-t border-zinc-900 bg-[#050505] px-6 py-16"
      >
        <div className="absolute left-6 top-16 bottom-16 w-px bg-zinc-900" />
        <div className="relative pl-6">
          <p className="text-[10px] uppercase tracking-[0.45em] text-zinc-600">The perspective</p>
          <h2 className="font-display mt-6 text-[clamp(2.25rem,10vw,3.25rem)] uppercase leading-[0.95] text-white">
            Most sites add noise.
          </h2>
          <h2 className="font-display mt-2 text-[clamp(2.25rem,10vw,3.25rem)] uppercase leading-[0.95] text-zinc-600">
            We prefer clarity.
          </h2>
          <p className="mt-8 max-w-sm text-base leading-relaxed text-zinc-500">
            In a world of infinite scroll, the rare thing is focus. Motion should defend ideas — not
            distract from them.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={ref}
      id="perspective"
      className="relative overflow-hidden border-t border-zinc-900 bg-[#050505] py-16 sm:py-20"
    >
      <FloatingShapes scrollYProgress={scrollYProgress} />

      <motion.div style={{ y, opacity }} className={`relative z-10 ${siteContainer}`}>
        <p className="text-[10px] uppercase tracking-[0.45em] text-zinc-600">( The perspective )</p>

        <div className="mt-10 max-w-5xl space-y-2 sm:space-y-3">
          <SplitTextReveal
            as="h2"
            text="Most sites add noise."
            mode="words"
            stagger={0.07}
            className="font-display block text-[clamp(2.5rem,5vw,5.5rem)] uppercase leading-[0.95] text-white"
          />
          <SplitTextReveal
            as="h2"
            text="We prefer clarity."
            mode="words"
            delay={0.15}
            stagger={0.07}
            className="font-display block text-[clamp(2.5rem,5vw,5.5rem)] uppercase leading-[0.95] text-zinc-500"
          />
        </div>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ delay: 0.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 max-w-2xl text-base leading-relaxed text-zinc-500 sm:text-lg"
        >
          In a world of infinite scroll, the rare thing is focus. Motion should defend ideas — not
          distract from them.
        </motion.p>
      </motion.div>
    </section>
  );
}
