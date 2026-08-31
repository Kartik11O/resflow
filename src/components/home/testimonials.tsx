"use client";

import { motion } from "framer-motion";
import { testimonials } from "@/lib/data";
import { fadeUp, scrollTransition, staggerContainer, viewportOnce } from "@/lib/motion";
import { SectionShell } from "@/components/home/section-shell";
import { usePerformance } from "@/components/providers/performance-provider";
import { MobileEyebrow, MobileSectionTitle } from "@/components/home/mobile/mobile-chrome";

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5 text-amber-400">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="text-sm">
          ★
        </span>
      ))}
    </div>
  );
}

function TestimonialsMobile() {
  return (
    <section className="border-t border-zinc-900 bg-[#0a0a0a] px-6 py-16">
      <MobileEyebrow>Kind words</MobileEyebrow>
      <MobileSectionTitle className="mt-4">Testimonials</MobileSectionTitle>
      <p className="mt-3 max-w-sm text-sm leading-relaxed text-zinc-500">
        What clients and collaborators say about working together.
      </p>

      <div className="mt-8 space-y-4">
        {testimonials.map((item) => (
          <blockquote
            key={item.name}
            className="flex flex-col rounded-2xl border border-zinc-800/80 bg-zinc-950/60 p-6"
          >
            <Stars count={item.rating} />
            <p className="mt-4 flex-1 text-sm leading-relaxed text-zinc-400">
              &ldquo;{item.quote}&rdquo;
            </p>
            <footer className="mt-6 border-t border-zinc-800/60 pt-5">
              <cite className="not-italic">
                <p className="font-semibold text-white">{item.name}</p>
                <p className="mt-0.5 text-sm text-zinc-500">{item.role}</p>
              </cite>
            </footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}

export function Testimonials() {
  const { isPhone } = usePerformance();

  if (isPhone) {
    return <TestimonialsMobile />;
  }

  return (
    <SectionShell
      eyebrow="Kind words"
      title="Testimonials"
      description="What clients and collaborators say about working together."
    >
      <motion.div
        variants={staggerContainer(0.1)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="grid gap-6 lg:grid-cols-2"
      >
        {testimonials.map((item) => (
          <motion.blockquote
            key={item.name}
            variants={fadeUp}
            transition={scrollTransition}
            whileHover={{ y: -4, borderColor: "rgba(255,255,255,0.15)" }}
            className="flex flex-col rounded-2xl border border-zinc-800/80 bg-zinc-950/60 p-8 sm:p-10"
          >
            <Stars count={item.rating} />
            <p className="mt-5 flex-1 text-base leading-relaxed text-zinc-400 sm:text-lg">
              &ldquo;{item.quote}&rdquo;
            </p>
            <footer className="mt-8 border-t border-zinc-800/60 pt-6">
              <cite className="not-italic">
                <p className="text-lg font-semibold text-white">{item.name}</p>
                <p className="mt-0.5 text-sm text-zinc-500">{item.role}</p>
              </cite>
            </footer>
          </motion.blockquote>
        ))}
      </motion.div>
    </SectionShell>
  );
}
