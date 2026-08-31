"use client";

import { motion } from "framer-motion";
import { skills } from "@/lib/data";
import {
  scaleIn,
  scrollTransition,
  slideFromLeft,
  staggerContainer,
  viewportOnce,
} from "@/lib/motion";
import { ScrollLine, ScrollStagger } from "@/components/home/scroll-reveal";

const groups = [
  { title: "Frontend Tools", items: skills.frontend },
  { title: "Backend Tools", items: skills.backend },
  { title: "UI Libraries", items: skills.ui },
];

export function Skills() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-20 sm:py-28">
      <ScrollLine className="mb-16" />

      <ScrollStagger className="space-y-14" stagger={0.14}>
        {groups.map((group) => (
          <motion.div key={group.title} variants={slideFromLeft} transition={scrollTransition}>
            <motion.h3
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={viewportOnce}
              transition={scrollTransition}
              className="mb-5 text-xl font-semibold text-white sm:text-2xl"
            >
              {group.title}
            </motion.h3>

            <motion.div
              variants={staggerContainer(0.025, 0.08)}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="flex flex-wrap gap-2"
            >
              {group.items.map((item) => (
                <motion.span
                  key={item}
                  variants={scaleIn}
                  transition={scrollTransition}
                  whileHover={{
                    scale: 1.06,
                    borderColor: "rgba(255,255,255,0.25)",
                    color: "#fafafa",
                  }}
                  className="cursor-default rounded-full border border-zinc-800 bg-zinc-950/60 px-3 py-1.5 text-xs text-zinc-500 sm:text-sm"
                >
                  {item}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>
        ))}
      </ScrollStagger>
    </section>
  );
}
