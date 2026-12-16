"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ExternalLink, FolderGit2 } from "lucide-react";
import { projects } from "@/lib/data";
import {
  clipUp,
  rotateIn,
  scaleIn,
  scrollTransition,
  staggerContainer,
  viewportOnce,
} from "@/lib/motion";
import { ScrollLine } from "@/components/home/scroll-reveal";

export function Projects() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const headingY = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section ref={ref} className="px-6 py-20 sm:py-28">
      <ScrollLine className="mb-16" />

      <motion.h2
        style={{ y: headingY }}
        initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
        whileInView={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
        viewport={viewportOnce}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="font-display mb-16 text-center text-[clamp(3rem,12vw,7rem)] leading-none tracking-tight text-white uppercase"
      >
        My Projects
      </motion.h2>

      <motion.div
        variants={staggerContainer(0.12)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mx-auto grid max-w-5xl gap-8 sm:grid-cols-2 lg:grid-cols-3"
      >
        {projects.map((project, index) => (
          <motion.article
            key={project.title}
            variants={index % 2 === 0 ? clipUp : rotateIn}
            transition={scrollTransition}
            whileHover={{ y: -10, scale: 1.02 }}
            className="group relative overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-950/50 p-6 transition-colors hover:border-zinc-600"
          >
            <motion.div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.04] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

            <motion.h3 whileHover={{ x: 4 }} className="relative text-xl font-semibold text-white">
              {project.title}
            </motion.h3>

            <motion.div
              variants={staggerContainer(0.04, 0.12)}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="relative mt-4 flex flex-wrap gap-2"
            >
              {project.tech.map((tag) => (
                <motion.span
                  key={tag}
                  variants={scaleIn}
                  whileHover={{ scale: 1.08 }}
                  className="rounded-full border border-zinc-800 px-3 py-1 text-xs text-zinc-400"
                >
                  {tag}
                </motion.span>
              ))}
            </motion.div>

            <div className="relative mt-6 flex gap-4">
              {project.github ? (
                <motion.a
                  href={project.github}
                  whileHover={{ x: 3, color: "#ffffff" }}
                  className="flex items-center gap-1.5 text-sm text-zinc-400"
                  aria-label={`Open ${project.title} GitHub repository`}
                >
                  <FolderGit2 size={16} />
                  GitHub
                </motion.a>
              ) : null}
              {project.demo ? (
                <motion.a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ x: 3, color: "#ffffff" }}
                  className="flex items-center gap-1.5 text-sm text-zinc-400"
                  aria-label={`Open ${project.title} live site`}
                >
                  <ExternalLink size={16} />
                  Live site
                </motion.a>
              ) : null}
            </div>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}
