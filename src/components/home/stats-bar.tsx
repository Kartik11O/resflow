"use client";

import { useRef } from "react";
import { motion, useMotionTemplate, useScroll, useSpring, useTransform } from "framer-motion";
import { stats } from "@/lib/data";
import { fadeUp, scrollTransition, staggerContainer, viewportOnce } from "@/lib/motion";

function StatCard3D({
  stat,
  index,
}: {
  stat: (typeof stats)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });

  const rotateX = useTransform(scrollYProgress, [0, 1], [18 - index * 3, 0]);
  const z = useTransform(scrollYProgress, [0, 1], [-30, 0]);
  const transform = useMotionTemplate`perspective(900px) rotateX(${rotateX}deg) translateZ(${z}px)`;

  return (
    <motion.div
      ref={ref}
      style={{ transform, transformStyle: "preserve-3d" }}
      whileHover={{ rotateX: -6, rotateY: 6, translateZ: 16, borderColor: "rgba(255,255,255,0.15)" }}
      className="rounded-2xl border border-zinc-800/80 bg-zinc-950 p-6 text-center shadow-lg shadow-black/20 sm:p-8"
    >
      <p className="font-display text-4xl leading-none text-white sm:text-5xl lg:text-6xl">
        {stat.value}
      </p>
      <p className="mt-3 text-sm font-medium text-zinc-300">{stat.label}</p>
      <p className="mt-1 text-xs text-zinc-600">{stat.sub}</p>
    </motion.div>
  );
}

export function StatsBar() {
  return (
    <section className="border-t border-zinc-900 bg-zinc-950/50 py-16 sm:py-20 [perspective:1000px]">
      <motion.div
        variants={staggerContainer(0.1)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mx-auto max-w-6xl px-6"
      >
        <motion.p variants={fadeUp} className="mb-8 text-center text-xs uppercase tracking-[0.35em] text-zinc-600">
          By the numbers
        </motion.p>
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-8">
          {stats.map((stat, i) => (
            <StatCard3D key={stat.label} stat={stat} index={i} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
