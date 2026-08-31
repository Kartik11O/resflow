"use client";

import { motion } from "framer-motion";
import { fadeUp, scaleIn, scrollTransition, staggerContainer, viewportOnce } from "@/lib/motion";
import { SectionShell } from "@/components/home/section-shell";
import { SplitTextReveal } from "@/components/home/split-text-reveal";
import { usePerformance } from "@/components/providers/performance-provider";
import { MobileEyebrow, MobileSectionTitle } from "@/components/home/mobile/mobile-chrome";

const perks = [
  "2-week average launch time",
  "Design + development included",
  "Post-launch support",
  "Unlimited revisions during build",
];

function AgencyCtaMobile() {
  return (
    <section className="border-t border-zinc-900 bg-[#0a0a0a] px-6 py-16">
      <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-gradient-to-b from-zinc-950 to-zinc-900">
        <div className="p-6">
          <MobileEyebrow>Work with us</MobileEyebrow>
          <MobileSectionTitle className="mt-4">Partner. Launch Fast.</MobileSectionTitle>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400">
            We&apos;re Resflow — helping founders go from zero to production, fast.
          </p>
          <a
            href="#contact"
            className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-white py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-950"
          >
            Start a project
          </a>
        </div>

        <div className="border-t border-zinc-800 bg-zinc-950/60 p-6">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-zinc-500">
            What you get
          </p>
          <ul className="mt-4 space-y-3">
            {perks.map((perk) => (
              <li key={perk} className="flex items-start gap-3 text-sm text-zinc-400">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-zinc-700 text-[10px] text-zinc-500">
                  ✓
                </span>
                {perk}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function AgencyCta() {
  const { isPhone } = usePerformance();

  if (isPhone) {
    return <AgencyCtaMobile />;
  }

  return (
    <SectionShell borderTop>
      <motion.div
        variants={staggerContainer(0.1)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="overflow-hidden rounded-3xl border border-zinc-800 bg-gradient-to-br from-zinc-950 to-zinc-900"
      >
        <div className="grid lg:grid-cols-2">
          <div className="p-10 sm:p-12 lg:p-14">
            <motion.p variants={fadeUp} className="text-[10px] uppercase tracking-[0.45em] text-zinc-600">
              ( Work with us )
            </motion.p>
            <SplitTextReveal
              as="h2"
              text="Partner. Launch Fast."
              mode="words"
              stagger={0.08}
              className="font-display mt-4 block text-[clamp(2.5rem,6vw,4rem)] uppercase leading-tight text-white"
            />
            <motion.p variants={fadeUp} transition={scrollTransition} className="mt-5 text-base leading-relaxed text-zinc-400">
              We&apos;re{" "}
              <a href="#team" className="text-zinc-200 underline underline-offset-4 hover:text-white">
                Resflow
              </a>
              , helping founders go from zero to production — fast.
            </motion.p>
            <motion.div variants={scaleIn} transition={scrollTransition} className="mt-8">
              <a
                href="#contact"
                className="inline-block rounded-full bg-white px-8 py-4 text-sm font-semibold text-zinc-950 transition-opacity hover:opacity-90"
              >
                Start a project
              </a>
            </motion.div>
          </div>

          <div className="border-t border-zinc-800 bg-zinc-950/50 p-10 sm:p-12 lg:border-l lg:border-t-0 lg:p-14">
            <motion.p variants={fadeUp} className="text-sm font-medium text-zinc-300">
              What you get
            </motion.p>
            <ul className="mt-6 space-y-4">
              {perks.map((perk) => (
                <motion.li
                  key={perk}
                  variants={fadeUp}
                  transition={scrollTransition}
                  className="flex items-center gap-3 text-base text-zinc-400"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-zinc-700 text-xs text-zinc-500">
                    ✓
                  </span>
                  {perk}
                </motion.li>
              ))}
            </ul>
            <motion.p variants={fadeUp} className="mt-8 rounded-xl border border-zinc-800 bg-zinc-900 p-4 text-sm text-zinc-500">
              🎁 First 10 signups get <span className="text-zinc-300">4 months</span> of post-launch support free.
            </motion.p>
          </div>
        </div>
      </motion.div>
    </SectionShell>
  );
}
