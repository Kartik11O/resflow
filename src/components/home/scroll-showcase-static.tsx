"use client";

import {
  MobileEyebrow,
  MobileSectionTitle,
} from "@/components/home/mobile/mobile-chrome";

const stats = [
  { value: "50+", label: "Projects shipped", span: "col-span-1" },
  { value: "5yr", label: "Experience", span: "col-span-1" },
  { value: "100%", label: "Client focus", span: "col-span-2" },
];

const words = ["Innovating", "Empowering", "Delivering"];

export function ScrollShowcaseStatic() {
  return (
    <section id="showcase" className="relative overflow-hidden border-b border-zinc-900 bg-[#0a0a0a]">
      <div className="absolute left-0 top-0 h-full w-1/3 bg-gradient-to-r from-zinc-950/80 to-transparent" />

      <div className="relative px-6 py-16">
        <MobileEyebrow index="02">The story</MobileEyebrow>
        <MobileSectionTitle className="mt-4">Portfolio</MobileSectionTitle>

        <div className="mt-6 flex flex-wrap gap-2">
          {words.map((word) => (
            <span
              key={word}
              className="rounded-full border border-zinc-800 bg-zinc-950 px-3 py-1.5 text-[10px] uppercase tracking-[0.25em] text-zinc-500"
            >
              {word}
            </span>
          ))}
        </div>

        <p className="mt-10 text-[10px] uppercase tracking-[0.35em] text-zinc-600">
          What we bring
        </p>

        <div className="mt-4 grid grid-cols-2 gap-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className={`rounded-2xl border border-zinc-800/90 bg-zinc-950 p-5 ${stat.span}`}
            >
              <p className="font-display text-4xl leading-none text-[#f0ebe3]">{stat.value}</p>
              <p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-2xl bg-[#f0ebe3] px-6 py-8 text-center">
          <p className="font-display text-[clamp(2rem,10vw,2.75rem)] uppercase leading-none text-zinc-950">
            Let&apos;s build
          </p>
          <p className="mt-3 text-xs uppercase tracking-[0.25em] text-zinc-600">
            Your next project starts here
          </p>
        </div>
      </div>
    </section>
  );
}
