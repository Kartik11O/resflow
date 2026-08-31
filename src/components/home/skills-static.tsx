"use client";

import { useState } from "react";
import { skills, skillMeta } from "@/lib/data";
import {
  MobileEyebrow,
  MobileSectionTitle,
} from "@/components/home/mobile/mobile-chrome";

const groups = [
  { key: "frontend" as const, title: "Frontend", items: skills.frontend, num: "01", desc: "Fast, accessible interfaces.", accent: "#5eb3ff" },
  { key: "backend" as const, title: "Backend", items: skills.backend, num: "02", desc: "APIs and data that scale.", accent: "#a78bfa" },
  { key: "ui" as const, title: "UI & Motion", items: skills.ui, num: "03", desc: "Motion, styling, and polish.", accent: "#f472b6" },
  { key: "wix" as const, title: "Wix Platform", items: skills.wix, num: "04", desc: "Studio sites, Velo, CMS & bookings.", accent: "#34d399" },
];

export function SkillsStatic() {
  const [active, setActive] = useState(0);
  const group = groups[active];
  const meta = skillMeta[group.key];

  return (
    <section id="skills" className="border-t border-zinc-900 bg-[#0a0a0a] px-6 py-16">
      <MobileEyebrow index="05">Expertise</MobileEyebrow>
      <MobileSectionTitle className="mt-4">Skills & Tools</MobileSectionTitle>
      <p className="mt-3 max-w-xs text-sm leading-relaxed text-zinc-500">
        Four stacks — custom code and Wix — tap to explore each one.
      </p>

      <div className="mt-8 flex flex-wrap gap-2">
        {groups.map((g, i) => (
          <button
            key={g.key}
            type="button"
            onClick={() => setActive(i)}
            className={`shrink-0 rounded-full border px-4 py-2.5 text-[11px] uppercase tracking-[0.15em] transition-colors ${
              active === i
                ? "border-white/30 bg-zinc-900 text-white"
                : "border-zinc-800 bg-zinc-950 text-zinc-500"
            }`}
          >
            {g.num} · {g.title}
          </button>
        ))}
      </div>

      <article
        className="mt-6 overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950"
        style={{ borderLeftColor: group.accent, borderLeftWidth: 3 }}
      >
        <div className="p-5">
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900 text-xl">
              {meta.icon}
            </span>
            <div>
              <p className="text-[10px] uppercase tracking-[0.35em] text-zinc-600">{group.num}</p>
              <h3 className="font-display mt-1 text-2xl uppercase leading-none text-white">
                {group.title}
              </h3>
              <p className="mt-2 text-sm text-zinc-500">{group.desc}</p>
            </div>
          </div>

          <p className="mt-5 text-[10px] uppercase tracking-[0.3em] text-zinc-600">
            {meta.highlight}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {group.items.map((item) => (
              <span
                key={item}
                className="rounded-lg border border-zinc-800 bg-[#0a0a0a] px-3 py-2 text-sm text-zinc-400"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </article>
    </section>
  );
}
