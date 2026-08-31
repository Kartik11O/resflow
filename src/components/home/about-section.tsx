"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { siteConfig, stats } from "@/lib/data";
import { fadeUp, scrollTransition, staggerContainer, viewportOnce } from "@/lib/motion";
import { SectionShell } from "@/components/home/section-shell";

export function AboutSection() {
  return (
    <SectionShell id="about" eyebrow="About" title="Who I am" borderTop>
      <motion.div
        variants={staggerContainer(0.12)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center"
      >
        <motion.div variants={fadeUp} transition={scrollTransition}>
          <p className="text-base leading-relaxed text-zinc-400 sm:text-lg">
            I&apos;m {siteConfig.name}, a {siteConfig.role} focused on fast, polished web
            experiences — from landing pages to full product builds with React, Next.js, and
            motion-driven UI.
          </p>
          <p className="mt-4 text-base leading-relaxed text-zinc-500">
            Based in {siteConfig.location}. {siteConfig.available ? "Currently open to new work." : "Booked at the moment."}
          </p>
          <a
            href={`mailto:${siteConfig.email}`}
            className="mt-8 inline-flex rounded-full border border-zinc-700 px-6 py-3 text-sm text-zinc-200 transition-colors hover:border-zinc-500 hover:text-white"
          >
            Get in touch
          </a>
        </motion.div>

        <motion.div variants={fadeUp} transition={scrollTransition} className="space-y-6">
          <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 p-2">
            <Image
              src={siteConfig.avatar}
              alt={siteConfig.name}
              width={480}
              height={480}
              className="h-auto w-full rounded-xl object-cover grayscale transition-all duration-500 hover:grayscale-0"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            {stats.slice(0, 4).map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-zinc-800 bg-zinc-950/80 px-4 py-3 text-center"
              >
                <p className="font-display text-2xl text-white">{stat.value}</p>
                <p className="mt-1 text-[11px] uppercase tracking-wider text-zinc-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </SectionShell>
  );
}
