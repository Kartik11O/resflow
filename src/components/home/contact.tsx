"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/lib/data";
import { nap, napAddressLine } from "@/lib/nap";
import { fadeUp, scrollTransition, staggerContainer, viewportOnce } from "@/lib/motion";
import { SectionShell } from "@/components/home/section-shell";
import { usePerformance } from "@/components/providers/performance-provider";
import { MobileEyebrow, MobileSectionTitle } from "@/components/home/mobile/mobile-chrome";

const title = "Let's Talk";

function ContactMobile() {
  return (
    <section id="contact" className="border-t border-zinc-900 bg-[#0a0a0a] px-6 py-16 pb-24">
      <MobileEyebrow index="07">Get in touch</MobileEyebrow>
      <MobileSectionTitle className="mt-4">{title}</MobileSectionTitle>
      <p className="mt-4 max-w-xs text-sm leading-relaxed text-zinc-500">
        Have a project in mind? Drop us a line — we typically reply within one business day.
      </p>

      <a
        href={`mailto:${siteConfig.email}`}
        className="mt-8 inline-flex w-full items-center justify-center rounded-2xl bg-[#f0ebe3] px-6 py-4 text-sm font-medium text-zinc-950"
      >
        {siteConfig.email}
      </a>

      <address className="mt-8 not-italic text-center text-sm text-zinc-500">
        <p className="font-medium text-zinc-300">{nap.name}</p>
        <p className="mt-1">{napAddressLine()}</p>
        <p className="mt-1">{nap.email}</p>
      </address>
    </section>
  );
}

export function Contact() {
  const { isPhone } = usePerformance();

  if (isPhone) {
    return <ContactMobile />;
  }

  return (
    <SectionShell id="contact" eyebrow="Get in touch" borderTop fullBleed className="pb-20 sm:pb-28">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <motion.h2
          variants={staggerContainer(0.05)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="font-display flex justify-center text-[clamp(3rem,6vw,7rem)] leading-none tracking-tight text-white"
        >
          {title.split("").map((char, i) => (
            <motion.span
              key={`${char}-${i}`}
              variants={fadeUp}
              transition={{ ...scrollTransition, delay: i * 0.03 }}
              whileHover={{ y: -4, color: "#f0ebe3" }}
              className="inline-block cursor-default"
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
        </motion.h2>

        <motion.a
          href={`mailto:${siteConfig.email}`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ ...scrollTransition, delay: 0.2 }}
          whileHover={{ scale: 1.03 }}
          className="mt-10 inline-block text-lg text-zinc-400 underline decoration-zinc-700 underline-offset-8 transition-colors hover:text-white hover:decoration-zinc-400 sm:text-xl"
        >
          {siteConfig.email}
        </motion.a>

        <motion.address
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ ...scrollTransition, delay: 0.3 }}
          className="mt-8 not-italic text-sm text-zinc-500"
        >
          <p className="font-medium text-zinc-300">{nap.name}</p>
          <p className="mt-1">{napAddressLine()}</p>
        </motion.address>
      </div>
    </SectionShell>
  );
}
