"use client";

import { useState } from "react";
import Image from "next/image";
import { PARTS, type ModelPartId } from "@/lib/process-parts";
import { useScrollControl } from "@/components/home/smooth-scroll-provider";
import {
  MobileCtaLink,
  MobileEyebrow,
  MobileSectionTitle,
} from "@/components/home/mobile/mobile-chrome";

const STEP_NUMS = ["01", "02", "03", "04"];

export function ThreeModelCompact() {
  const [activePart, setActivePart] = useState<ModelPartId>(PARTS[0]?.id ?? "design");
  const activeMeta = PARTS.find((p) => p.id === activePart);

  return (
    <section id="model-3d" className="border-y border-zinc-800/80 bg-[#070707] px-6 py-16">
      <MobileEyebrow index="04">How we work</MobileEyebrow>
      <MobileSectionTitle className="mt-4">Built to Flow</MobileSectionTitle>
      <p className="mt-3 max-w-xs text-sm leading-relaxed text-zinc-500">
        Four steps from idea to launch — tap each to read more.
      </p>

      <div className="mt-8 grid grid-cols-2 gap-3">
        {PARTS.map((part, i) => {
          const isActive = activePart === part.id;
          return (
            <button
              key={part.id}
              type="button"
              onClick={() => setActivePart(part.id)}
              className={`relative overflow-hidden rounded-2xl border p-4 text-left transition-colors ${
                isActive
                  ? "border-white/25 bg-zinc-900"
                  : "border-zinc-800 bg-zinc-950"
              }`}
            >
              <span
                className="absolute left-0 top-0 h-full w-1"
                style={{ backgroundColor: isActive ? part.accent : "transparent" }}
              />
              <span
                className={`font-display text-xl leading-none tracking-wide ${
                  isActive ? "text-white" : "text-zinc-300"
                }`}
              >
                {STEP_NUMS[i]}
              </span>
              <span className="relative mt-3 block h-11 w-11 overflow-hidden rounded-lg border border-zinc-700">
                <Image
                  src={part.texture}
                  alt={part.planet}
                  fill
                  sizes="44px"
                  className="object-cover"
                />
              </span>
              <h3 className="font-display mt-3 text-lg uppercase leading-none text-white">
                {part.label}
              </h3>
              <p className="mt-1 text-[9px] uppercase tracking-[0.2em] text-zinc-600">
                {part.planet}
              </p>
            </button>
          );
        })}
      </div>

      {activeMeta && (
        <div
          className="mt-4 rounded-2xl border border-zinc-800 bg-zinc-950 p-5"
          style={{ boxShadow: `inset 3px 0 0 ${activeMeta.accent}` }}
        >
          <p className="text-[10px] uppercase tracking-[0.35em] text-zinc-500">
            {activeMeta.planet} · {activeMeta.label}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-zinc-300">{activeMeta.hint}</p>
        </div>
      )}

      <div className="mt-8 flex flex-wrap gap-3">
        <MobileCtaLink href="#skills" primary>
          View skills
        </MobileCtaLink>
      </div>
    </section>
  );
}
