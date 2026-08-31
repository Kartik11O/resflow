"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqs } from "@/lib/data";
import { usePerformance } from "@/components/providers/performance-provider";
import { MobileEyebrow, MobileSectionTitle } from "@/components/home/mobile/mobile-chrome";
import { SectionShell } from "@/components/home/section-shell";

function FaqList({ compact }: { compact?: boolean }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className={`space-y-3 ${compact ? "" : "max-w-3xl"}`}>
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index;
        return (
          <article
            key={faq.question}
            className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950"
            itemScope
            itemProp="mainEntity"
            itemType="https://schema.org/Question"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
              aria-expanded={isOpen}
            >
              <h3 className="text-sm font-medium text-white sm:text-base" itemProp="name">
                {faq.question}
              </h3>
              <ChevronDown
                size={18}
                className={`shrink-0 text-zinc-500 transition-transform ${isOpen ? "rotate-180" : ""}`}
              />
            </button>
            {isOpen && (
              <div
                className="border-t border-zinc-800/80 px-5 pb-5 pt-4 sm:px-6"
                itemScope
                itemProp="acceptedAnswer"
                itemType="https://schema.org/Answer"
              >
                <p className="text-sm leading-relaxed text-zinc-400" itemProp="text">
                  {faq.answer}
                </p>
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}

function FaqMobile() {
  return (
    <section id="faq" className="border-t border-zinc-900 bg-[#0a0a0a] px-6 py-16">
      <MobileEyebrow>FAQ</MobileEyebrow>
      <MobileSectionTitle className="mt-4">Common Questions</MobileSectionTitle>
      <p className="mt-3 max-w-sm text-sm leading-relaxed text-zinc-500">
        Next.js, custom code, or Wix — here&apos;s how we work and what to expect.
      </p>
      <div className="mt-8">
        <FaqList compact />
      </div>
    </section>
  );
}

export function FaqSection() {
  const { isPhone } = usePerformance();

  if (isPhone) {
    return <FaqMobile />;
  }

  return (
    <SectionShell
      id="faq"
      eyebrow="FAQ"
      title="Common Questions"
      description="Answers about our process, pricing approach, Wix vs custom builds, timelines, and SEO."
      borderTop
    >
      <FaqList />
    </SectionShell>
  );
}
