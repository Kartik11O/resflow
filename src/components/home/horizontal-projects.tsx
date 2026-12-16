"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, FolderGit2 } from "lucide-react";
import { projects } from "@/lib/data";
import { workPath } from "@/lib/routes";
import { fadeUp, scrollTransition, staggerContainer, viewportOnce } from "@/lib/motion";
import { SplitTextReveal } from "@/components/home/split-text-reveal";
import { VerticalLabel } from "@/components/home/vertical-label";
import { usePerformance } from "@/components/providers/performance-provider";
import { siteContainer } from "@/lib/responsive";
import {
  MobileEyebrow,
  MobileSectionTitle,
} from "@/components/home/mobile/mobile-chrome";

function FeaturedProject({
  project,
  staticMode,
}: {
  project: (typeof projects)[0];
  staticMode?: boolean;
}) {
  const className =
    "group relative grid overflow-hidden rounded-3xl border border-zinc-700/80 bg-zinc-950 shadow-[0_0_80px_rgba(255,255,255,0.04)] lg:grid-cols-2";

  const content = (
    <>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.04] via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative min-h-[280px] overflow-hidden sm:min-h-[360px] lg:min-h-[420px]">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className={`object-cover ${staticMode ? "" : "transition-transform duration-700 group-hover:scale-105"}`}
          sizes="(max-width: 1024px) 100vw, 50vw"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-zinc-950/30 lg:to-zinc-950" />
        <span className="absolute left-6 top-6 rounded-full border border-white/20 bg-zinc-950/70 px-4 py-1.5 text-[10px] uppercase tracking-[0.3em] text-white">
          Featured
        </span>
      </div>

      <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-12">
        <div className="flex items-center justify-between gap-4">
          <span className="text-[10px] uppercase tracking-[0.4em] text-zinc-500">{project.category}</span>
          <span className="font-display text-6xl leading-none text-white/10">01</span>
        </div>
        <h3 className="font-display mt-4 text-4xl uppercase leading-none tracking-tight text-white sm:text-5xl lg:text-6xl">
          {project.title}
        </h3>
        <p className="mt-5 max-w-lg text-base leading-relaxed text-zinc-400">{project.desc}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {project.tech.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1 text-[11px] text-zinc-400"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="mt-8 flex items-center gap-2 text-sm font-medium uppercase tracking-wider text-white">
          View project
          <ArrowUpRight size={18} />
        </div>
      </div>
    </>
  );

  if (staticMode) {
    return (
      <a href={workPath(project.slug)} className={className}>
        {content}
      </a>
    );
  }

  return (
    <motion.a
      href={workPath(project.slug)}
      variants={fadeUp}
      transition={scrollTransition}
      whileHover={{ y: -4 }}
      className={className}
    >
      {content}
    </motion.a>
  );
}

function ProjectTile({
  project,
  index,
  staticMode,
}: {
  project: (typeof projects)[0];
  index: number;
  staticMode?: boolean;
}) {
  const className = "group relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950";

  const content = (
    <>
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className={`object-cover ${staticMode ? "" : "transition-transform duration-700 group-hover:scale-105"}`}
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-5">
          <span className="rounded-full border border-zinc-700/80 bg-zinc-950/80 px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-zinc-300">
            {project.category}
          </span>
          <span className="font-display text-4xl leading-none text-white/15">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
        {!staticMode && (
          <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <span className="flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-zinc-950">
              View case
              <ExternalLink size={14} />
            </span>
          </div>
        )}
      </div>

      <div className="p-6">
        <p className="text-[10px] uppercase tracking-[0.35em] text-zinc-600">{project.year}</p>
        <h3 className="mt-2 font-display text-2xl uppercase leading-none tracking-tight text-white sm:text-3xl">
          <Link href={workPath(project.slug)} className="hover:text-zinc-200">
            {project.title}
          </Link>
        </h3>
        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-zinc-500">{project.desc}</p>
        <div className="mt-5 flex gap-5 border-t border-zinc-800 pt-5">
          {project.github ? (
            <a
              href={project.github}
              className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-zinc-500 transition-colors hover:text-white"
            >
              <FolderGit2 size={14} />
              Code
            </a>
          ) : null}
          {project.demo ? (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-zinc-500 transition-colors hover:text-white"
            >
              <ExternalLink size={14} />
              Live
            </a>
          ) : null}
        </div>
      </div>
    </>
  );

  if (staticMode) {
    return <article className={className}>{content}</article>;
  }

  return (
    <motion.article variants={fadeUp} transition={scrollTransition} className={className}>
      {content}
    </motion.article>
  );
}

export function HorizontalProjects() {
  const { isPhone } = usePerformance();
  const [featured, ...rest] = projects;
  const HeaderWrap = isPhone ? "div" : motion.div;
  const GridWrap = isPhone ? "div" : motion.div;
  const CtaWrap = isPhone ? "div" : motion.div;
  const headerMotion = isPhone
    ? {}
    : { initial: "hidden" as const, whileInView: "visible" as const, viewport: viewportOnce, variants: staggerContainer(0.08) };
  const gridMotion = isPhone
    ? {}
    : { initial: "hidden" as const, whileInView: "visible" as const, viewport: viewportOnce, variants: staggerContainer(0.12, 0.08) };
  const ctaMotion = isPhone
    ? {}
    : { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: viewportOnce, transition: scrollTransition };

  return (
    <section
      id="projects"
      className="relative border-y border-zinc-800/80 bg-[#070707] py-20 sm:py-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.06),transparent_50%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      <div className={`relative ${siteContainer}`}>
        {isPhone ? (
          <>
            <div className="mb-10">
              <MobileEyebrow index="03">Selected work</MobileEyebrow>
              <MobileSectionTitle className="mt-4">Our Work</MobileSectionTitle>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-zinc-500">
                Recent launches across fintech, architecture, commerce, and healthcare.
              </p>
            </div>

            {featured && (
              <div className="mb-6">
                <FeaturedProject project={featured} staticMode />
              </div>
            )}

            <p className="mb-4 mt-8 text-[10px] uppercase tracking-[0.35em] text-zinc-600">
              More projects
            </p>
            <div className="space-y-4">
              {rest.map((project, i) => (
                <ProjectTile key={project.title} project={project} index={i + 1} staticMode />
              ))}
            </div>

            <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6">
              <p className="font-display text-4xl uppercase leading-none text-white">
                {projects.length}+
              </p>
              <p className="mt-2 text-sm text-zinc-500">projects shipped for growing brands</p>
              <a
                href="#contact"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#f0ebe3] px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-950"
              >
                Start yours
                <ArrowUpRight size={14} />
              </a>
            </div>
          </>
        ) : (
          <>
            <HeaderWrap {...headerMotion} className="mb-12 flex flex-col gap-8 sm:mb-16 lg:flex-row lg:items-end lg:justify-between">
              <div className="flex gap-6">
                <VerticalLabel text="work" className="hidden shrink-0 lg:flex" />
                <div>
                  <motion.p variants={fadeUp} className="text-[10px] uppercase tracking-[0.45em] text-zinc-500">
                    ( Selected projects )
                  </motion.p>
                  <SplitTextReveal
                    as="h2"
                    text="Our Work"
                    mode="letters"
                    stagger={0.035}
                    className="font-display mt-3 block text-[clamp(3.5rem,5vw,7rem)] uppercase leading-[0.9] text-white"
                  />
                </div>
              </div>
              <motion.p
                variants={fadeUp}
                transition={scrollTransition}
                className="max-w-md text-sm leading-relaxed text-zinc-500 sm:text-base lg:text-right"
              >
                Recent launches across fintech, architecture, commerce, and healthcare — design and
                development, end to end.
              </motion.p>
            </HeaderWrap>

            {featured && (
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                variants={staggerContainer(0.1)}
                className="mb-8 sm:mb-10"
              >
                <FeaturedProject project={featured} />
              </motion.div>
            )}

            <GridWrap {...gridMotion} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((project, i) => (
                <ProjectTile key={project.title} project={project} index={i + 1} />
              ))}
            </GridWrap>

            <CtaWrap
              {...ctaMotion}
              className="mt-12 flex flex-col items-center justify-between gap-6 rounded-2xl border border-zinc-800 bg-zinc-950/60 px-8 py-8 sm:flex-row sm:px-10"
            >
              <p className="text-center text-sm text-zinc-500 sm:text-left">
                <span className="font-display text-3xl uppercase text-white">{projects.length}+</span>
                <span className="ml-3">projects shipped for startups and growing brands</span>
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-zinc-600 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:border-white hover:bg-white hover:text-zinc-950"
              >
                Start yours
                <ArrowUpRight size={16} />
              </a>
            </CtaWrap>
          </>
        )}
      </div>
    </section>
  );
}
