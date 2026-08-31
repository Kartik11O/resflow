"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { projects } from "@/lib/data";
import { SectionShell } from "@/components/home/section-shell";

export function FeaturedCarousel() {
  const [index, setIndex] = useState(0);
  const project = projects[index];

  const prev = () => setIndex((i) => (i - 1 + projects.length) % projects.length);
  const next = () => setIndex((i) => (i + 1) % projects.length);

  if (!project) return null;

  return (
    <SectionShell id="featured" eyebrow="Featured" title="Selected work" borderTop>
      <div className="relative overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950">
        <AnimatePresence mode="wait">
          <motion.div
            key={project.title}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="grid lg:grid-cols-2"
          >
            <div className="relative min-h-[240px] lg:min-h-[360px]">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="flex flex-col justify-center p-8 sm:p-10">
              <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">{project.year}</p>
              <h3 className="font-display mt-3 text-4xl uppercase leading-none text-white">{project.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-zinc-400">{project.desc}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span key={t} className="rounded-full border border-zinc-800 px-3 py-1 text-xs text-zinc-500">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="absolute bottom-4 right-4 flex gap-2">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous project"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-700 bg-zinc-950/90 text-zinc-300 transition-colors hover:text-white"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next project"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-700 bg-zinc-950/90 text-zinc-300 transition-colors hover:text-white"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </SectionShell>
  );
}
