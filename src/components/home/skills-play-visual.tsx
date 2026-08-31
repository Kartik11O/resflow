"use client";

import { SKILL_STACKS, type SkillStackKey } from "@/lib/skill-stacks";
import { radiusStage, radiusControl, radiusPill } from "@/lib/responsive";

const EQ_BARS = [
  0.35, 0.7, 1, 0.55, 0.9, 0.4, 0.8, 0.62, 0.95, 0.48, 0.75, 1, 0.58, 0.88, 0.42, 0.66, 0.92, 0.5, 0.78, 0.6,
];

type SkillsPlayVisualProps = {
  activeKey: SkillStackKey;
};

export function SkillsPlayVisual({ activeKey }: SkillsPlayVisualProps) {
  const stack = SKILL_STACKS.find((s) => s.key === activeKey) ?? SKILL_STACKS[0];
  const letters = stack.title.toUpperCase().split("");
  const ticker = [...stack.items, ...stack.items];

  return (
    <div className={`relative isolate overflow-hidden ${radiusStage} border border-zinc-800 bg-[#0c0c0c]`}>
      <div className="skill-scanlines pointer-events-none absolute inset-0 z-20 opacity-[0.12]" aria-hidden />

      <div className="relative flex items-center justify-between gap-3 border-b border-zinc-800 bg-zinc-950 px-4 py-2.5 sm:px-5">
        <p className="min-w-0 truncate font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-500 sm:tracking-[0.28em]">
          Mix / {stack.num} · {stack.highlight}
        </p>
        <div className="flex gap-1.5" aria-hidden>
          {SKILL_STACKS.map((s) => (
            <span
              key={s.key}
              className="skill-led h-2 w-2 rounded-full"
              style={{
                background: s.key === activeKey ? s.accent : "#3f3f46",
                boxShadow: s.key === activeKey ? `0 0 8px ${s.accent}` : undefined,
              }}
            />
          ))}
        </div>
      </div>

      <div className="relative px-4 pb-3 pt-5 sm:px-6 sm:pt-8">
        <div
          className="flex h-12 items-end justify-center gap-[3px] sm:h-20 sm:gap-1"
          aria-hidden
        >
          {EQ_BARS.map((peak, i) => (
            <span
              key={i}
              className={`skill-eq w-[5px] origin-bottom rounded-full sm:w-2 ${i >= 12 ? "hidden sm:inline-block" : ""}`}
              style={{
                height: "100%",
                background: stack.accent,
                opacity: 0.35 + peak * 0.5,
                animationDelay: `${-i * 0.11}s`,
                animationDuration: `${0.55 + (i % 5) * 0.12}s`,
              }}
            />
          ))}
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-1 sm:gap-1.5">
          {letters.map((letter, i) => (
            <span
              key={`${stack.key}-${i}`}
              className={`skill-flap relative inline-flex h-10 w-7 items-center justify-center overflow-hidden ${radiusControl} border border-zinc-800 bg-zinc-950 font-display text-xl uppercase leading-none text-white sm:h-16 sm:w-11 sm:text-4xl`}
              style={{ animationDelay: `${i * 45}ms` }}
            >
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-1/2 z-10 h-px bg-black/50"
              />
              {letter}
            </span>
          ))}
        </div>

        <p className="mt-5 text-center font-mono text-[11px] text-zinc-500 sm:text-xs">
          <span style={{ color: stack.accent }}>$</span> compile --stack {stack.key}
          <span className="skill-caret ml-1 inline-block h-3 w-1.5 align-middle" style={{ background: stack.accent }} />
        </p>
      </div>

      <div className="overflow-hidden border-t border-zinc-800 bg-zinc-950/80">
        <div className="skill-ticker flex w-max gap-2 py-3 pl-3">
          {ticker.map((item, i) => (
            <span
              key={`${item}-${i}`}
              className={`shrink-0 ${radiusPill} border border-zinc-800 bg-[#0c0c0c] px-3 py-1 text-[11px] uppercase tracking-wide text-zinc-400`}
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
