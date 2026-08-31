"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { servicePath } from "@/lib/routes";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/data";
import { scrollTransition, viewportOnce } from "@/lib/motion";
import { SectionShell } from "@/components/home/section-shell";
import { SplitTextReveal } from "@/components/home/split-text-reveal";
import { usePerformance } from "@/components/providers/performance-provider";
import { MobileEyebrow, MobileSectionTitle } from "@/components/home/mobile/mobile-chrome";

const layout = [
  "md:col-span-2",
  "md:col-span-1",
  "md:col-span-1",
  "md:col-span-1",
  "md:col-span-1",
] as const;

function ServicesMobile() {
  return (
    <section id="services" className="border-t border-zinc-900 bg-[#0a0a0a] px-6 py-16">
      <MobileEyebrow>What we do</MobileEyebrow>
      <MobileSectionTitle className="mt-4">Services</MobileSectionTitle>
      <p className="mt-3 max-w-sm text-sm leading-relaxed text-zinc-500">
        Custom Next.js, Wix Studio, design, motion, and launch — one team from first call to production.
      </p>

      <div className="mt-8 space-y-3">
        {services.map((service, i) => (
          <article
            key={service.id}
            className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5"
          >
            <div className="flex items-start justify-between gap-4">
              <span className="font-display text-xl leading-none tracking-wide text-zinc-300">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900 text-lg">
                {service.icon}
              </span>
            </div>
            <h3 className="font-display mt-4 text-2xl uppercase leading-none text-white">
              {service.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-500">{service.desc}</p>
            <Link
              href={servicePath(service.slug)}
              className="mt-4 inline-block text-xs uppercase tracking-wider text-zinc-400 hover:text-white"
            >
              Learn more
            </Link>
            <div className="mt-4 flex flex-wrap gap-2">
              {service.highlights.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-zinc-800 px-2.5 py-1 text-[10px] uppercase tracking-wider text-zinc-500"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function ServicesSection() {
  const { isPhone } = usePerformance();

  if (isPhone) {
    return <ServicesMobile />;
  }

  return (
    <SectionShell
      id="services"
      eyebrow="What we do"
      title="Services"
      description="Custom Next.js builds, Wix Studio sites, design, motion, and launch — one team from first call to production."
      borderTop
    >
      <div className="grid gap-px overflow-hidden border border-zinc-800 bg-zinc-800 md:grid-cols-3">
        {services.map((service, i) => (
          <article
            key={service.id}
            className={`group relative flex h-full min-h-[280px] flex-col bg-zinc-950 p-8 sm:p-10 ${layout[i] ?? ""}`}
          >
            <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/[0.03] blur-2xl transition-opacity duration-500 group-hover:opacity-100" />

            <div className="flex items-start justify-between gap-4">
              <span className="font-display text-xl leading-none tracking-wide text-zinc-300">
                {String(i + 1).padStart(2, "0")}
              </span>
              <motion.span
                whileHover={{ rotate: 45 }}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-800 text-zinc-500 transition-colors group-hover:border-zinc-600 group-hover:text-white"
              >
                <ArrowUpRight size={16} />
              </motion.span>
            </div>

            <span className="mt-8 flex h-12 w-12 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900 text-xl">
              {service.icon}
            </span>

            <h3 className="mt-6 font-display text-3xl uppercase leading-none tracking-tight text-white sm:text-4xl">
              {service.title}
            </h3>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-500 sm:text-base">
              {service.desc}
            </p>

            <Link
              href={servicePath(service.slug)}
              className="mt-5 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-zinc-300 hover:text-white"
            >
              Learn more
              <ArrowUpRight size={14} />
            </Link>
            <ul className="mt-auto flex flex-wrap gap-2 pt-8">
              {service.highlights.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-zinc-800 bg-zinc-900/80 px-3 py-1 text-[11px] uppercase tracking-wider text-zinc-500 transition-colors group-hover:border-zinc-700 group-hover:text-zinc-300"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewportOnce}
        transition={scrollTransition}
        className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl border border-zinc-800 bg-zinc-950/50 p-8 sm:flex-row sm:items-center sm:p-10"
      >
        <div>
          <SplitTextReveal
            as="p"
            text="Need something custom?"
            mode="words"
            stagger={0.06}
            className="font-display text-2xl uppercase tracking-tight text-white sm:text-3xl"
          />
          <p className="mt-3 max-w-md text-sm text-zinc-500 sm:text-base">
            Tell us what you&apos;re building — we&apos;ll shape a scope and timeline that fits.
          </p>
        </div>
        <a
          href="#contact"
          className="inline-flex shrink-0 items-center gap-2 rounded-full border border-zinc-600 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:border-white hover:bg-white hover:text-zinc-950"
        >
          Get in touch
          <ArrowUpRight size={16} />
        </a>
      </motion.div>
    </SectionShell>
  );
}
