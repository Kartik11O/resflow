"use client";

import { PARTS, type ModelPartId } from "@/lib/process-parts";
import { radiusStage } from "@/lib/responsive";

const BLOB_COLORS: Record<ModelPartId, string> = {
  design: "#f0ebe3",
  develop: "#5eb3ff",
  motion: "#f472b6",
  launch: "#facc15",
};

const FLOAT_CHIPS: Record<ModelPartId, string[]> = {
  design: ["Brand systems", "UI layouts", "Type", "Color", "Figma", "Wireframes"],
  develop: ["React", "Next.js", "TypeScript", "APIs", "Git", "Testing"],
  motion: ["GSAP", "Scroll", "Framer", "Timing", "Interaction", "Easing"],
  launch: ["Vercel", "Deploy", "SEO", "Analytics", "Iterate", "CI/CD"],
};

const CHIP_SLOTS = [
  { top: "16%", left: "8%" },
  { top: "12%", left: "66%" },
  { top: "40%", left: "5%" },
  { top: "42%", left: "72%" },
  { top: "70%", left: "12%" },
  { top: "68%", left: "62%" },
] as const;

type ProcessPlayVisualProps = {
  activePart: ModelPartId;
};

export function ProcessPlayVisual({ activePart }: ProcessPlayVisualProps) {
  const color = BLOB_COLORS[activePart];
  const activeIndex = Math.max(0, PARTS.findIndex((p) => p.id === activePart));
  const chips = FLOAT_CHIPS[activePart];

  return (
    <div className={`relative isolate overflow-hidden ${radiusStage} border border-zinc-800 bg-[#0c0c0c]`}>
      <div
        className="pointer-events-none absolute inset-0 opacity-40 transition-colors duration-500"
        style={{
          background: `radial-gradient(ellipse at 50% 40%, ${color}22, transparent 62%)`,
        }}
      />

      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-30"
        viewBox="0 0 800 360"
        fill="none"
        aria-hidden
      >
        <path
          className="process-squiggle"
          d="M40 220 C 140 80, 240 300, 360 160 S 560 40, 760 180"
          stroke={color}
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="12 14"
        />
      </svg>

      <div className="relative mx-auto grid min-h-[210px] place-items-center px-5 py-10 sm:min-h-[340px] sm:px-6 sm:py-16">
        <div
          className="process-blob absolute h-28 w-28 rounded-[42%_58%_48%_52%] sm:h-52 sm:w-52"
          style={{ background: color, opacity: 0.22 }}
        />
        <div
          className="process-blob-alt absolute h-20 w-20 rounded-[58%_42%_62%_38%] sm:h-36 sm:w-36"
          style={{ background: color, opacity: 0.35 }}
        />

        <div className="process-shape process-shape-a absolute left-[12%] top-[22%] hidden h-8 w-8 rotate-12 rounded-md border-2 border-[#facc15]/80 bg-[#facc15]/15 sm:block" />
        <div className="process-shape process-shape-b absolute right-[16%] top-[18%] hidden h-0 w-0 border-l-[14px] border-r-[14px] border-b-[24px] border-l-transparent border-r-transparent border-b-[#f472b6] sm:block" />
        <div className="process-shape process-shape-c absolute bottom-[18%] left-[22%] hidden h-4 w-4 rounded-full bg-[#5eb3ff] sm:block" />
        <div className="process-shape process-shape-d absolute bottom-[24%] right-[20%] hidden h-10 w-10 rounded-full border-2 border-dashed border-[#f0ebe3]/50 sm:block" />

        {chips.map((item, i) => {
          const slot = CHIP_SLOTS[i];
          return (
            <span
              key={`${activePart}-${item}`}
              className={`process-chip pointer-events-none absolute z-10 inline-block max-w-[7.5rem] truncate rounded-full border border-white/10 bg-zinc-950/85 px-2.5 py-1 text-[10px] text-zinc-300 shadow-[0_8px_24px_rgba(0,0,0,0.35)] backdrop-blur-sm sm:max-w-[10rem] sm:px-3 sm:py-1.5 sm:text-[11px] ${
                i >= 3 ? "hidden sm:inline-block" : ""
              }`}
              style={{
                top: slot.top,
                left: slot.left,
                animationDelay: `${-i * 0.55}s`,
                boxShadow: `0 0 0 1px ${color}22`,
              }}
            >
              {item}
            </span>
          );
        })}

        <div className="relative z-20 text-center">
          <p className="text-[10px] uppercase tracking-[0.4em] text-zinc-500">Step {String(activeIndex + 1).padStart(2, "0")}</p>
          <p className="font-display mt-2 text-[clamp(2.25rem,12vw,5.5rem)] uppercase leading-none text-white">
            {PARTS[activeIndex]?.label}
          </p>
          <p className="mx-auto mt-3 hidden max-w-sm text-sm leading-relaxed text-zinc-400 sm:mt-4 sm:block">
            A light, playful flow — tap a step and watch the scene bounce with it.
          </p>
        </div>
      </div>
    </div>
  );
}
