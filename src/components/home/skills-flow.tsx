"use client";

import { useState } from "react";
import { SKILL_STACKS, type SkillStackKey } from "@/lib/skill-stacks";
import { siteContainer, radiusCard, radiusPill } from "@/lib/responsive";
import { ProcessViewToggle } from "@/components/home/process-view-toggle";
import { SkillsPlayVisual } from "@/components/home/skills-play-visual";
import { usePerformance } from "@/components/providers/performance-provider";
import { MobileEyebrow, MobileSectionTitle } from "@/components/home/mobile/mobile-chrome";

function SkillsMobile({
  activeKey,
  onSelect,
}: {
  activeKey: SkillStackKey;
  onSelect: (key: SkillStackKey) => void;
}) {
  const active = SKILL_STACKS.find((s) => s.key === activeKey) ?? SKILL_STACKS[0];

  return (
    <section id="skills" className="relative overflow-hidden border-t border-zinc-900 bg-[#0a0a0a] px-6 py-16">
      <MobileEyebrow index="05">Expertise</MobileEyebrow>
      <MobileSectionTitle className="mt-4">Skills & Tools</MobileSectionTitle>
      <p className="mt-3 max-w-sm text-sm leading-relaxed text-zinc-500">
        Four stacks — tap a channel and the mixer follows.
      </p>

      <div className="mt-7">
        <SkillsPlayVisual activeKey={activeKey} />
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2">
        {SKILL_STACKS.map((stack) => {
          const isActive = activeKey === stack.key;
          return (
            <button
              key={stack.key}
              type="button"
              onClick={() => onSelect(stack.key)}
              className={`${radiusCard} border px-4 py-3.5 text-left transition-colors ${
                isActive ? "border-white/30 bg-zinc-900" : "border-zinc-800 bg-zinc-950"
              }`}
              style={{ boxShadow: isActive ? `0 0 0 1px ${stack.accent}55` : undefined }}
            >
              <span className="flex items-center justify-between">
                <span className={`font-display text-lg tracking-wide ${isActive ? "text-white" : "text-zinc-300"}`}>
                  {stack.num}
                </span>
                <span className="font-display text-base" style={{ color: isActive ? stack.accent : "#71717a" }}>
                  {stack.mark}
                </span>
              </span>
              <h3 className="font-display mt-2 text-xl uppercase leading-none text-white">{stack.title}</h3>
            </button>
          );
        })}
      </div>

      <article
        className={`${radiusCard} mt-5 border border-zinc-800 bg-zinc-950 p-5`}
        style={{ boxShadow: `inset 3px 0 0 ${active.accent}` }}
      >
        <p className="text-[10px] uppercase tracking-[0.3em] text-zinc-500">{active.highlight}</p>
        <p className="mt-2 text-sm leading-relaxed text-zinc-400">{active.desc}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {active.items.map((item) => (
            <span
              key={item}
              className={`${radiusPill} border border-zinc-800 bg-[#0a0a0a] px-3 py-1.5 text-xs text-zinc-400`}
            >
              {item}
            </span>
          ))}
        </div>
      </article>
    </section>
  );
}

export function SkillsFlow({
  onSwitchTo3d,
}: {
  onSwitchTo3d: () => void;
}) {
  const [activeKey, setActiveKey] = useState<SkillStackKey>("frontend");
  const active = SKILL_STACKS.find((s) => s.key === activeKey) ?? SKILL_STACKS[0];
  const { enableScrollPin, isPhone } = usePerformance();

  if (isPhone) {
    return <SkillsMobile activeKey={activeKey} onSelect={setActiveKey} />;
  }

  return (
    <section
      id="skills"
      className="relative overflow-hidden border-t border-zinc-900 bg-[#0a0a0a]"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

      <div className={`${siteContainer} py-16 sm:py-20 lg:py-24`}>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.45em] text-zinc-600">
              ( Expertise )
            </p>
            <h2 className="font-display mt-3 text-[clamp(2.75rem,5vw,5.5rem)] uppercase leading-none tracking-tight text-white">
              Skills & Tools
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-500 sm:text-base">
              Four stacks on a mixer board
              {enableScrollPin ? " — switch to 3D stacks if you want the scroll scene." : "."}
            </p>
          </div>
          {enableScrollPin && (
            <ProcessViewToggle
              mode="normal"
              threeDLabel="3D stacks"
              ariaLabel="Skills section view"
              onChange={(mode) => mode === "3d" && onSwitchTo3d()}
            />
          )}
        </div>

        <div className="mt-10">
          <SkillsPlayVisual activeKey={activeKey} />
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_STACKS.map((stack) => {
            const isActive = activeKey === stack.key;
            return (
              <button
                key={stack.key}
                type="button"
                onClick={() => setActiveKey(stack.key)}
                className={`skill-key cursor-pointer ${radiusCard} border p-5 text-left transition-colors duration-200 ${
                  isActive
                    ? "border-white/30 bg-zinc-900"
                    : "border-zinc-800 bg-zinc-950 hover:border-zinc-600"
                }`}
                style={{ boxShadow: isActive ? `0 0 0 1px ${stack.accent}55` : undefined }}
              >
                <span className="flex items-center justify-between">
                  <span
                    className={`font-display text-xl leading-none tracking-wide ${
                      isActive ? "text-white" : "text-zinc-300"
                    }`}
                  >
                    {stack.num}
                  </span>
                  <span
                    className="font-display text-lg leading-none"
                    style={{ color: isActive ? stack.accent : "#71717a" }}
                  >
                    {stack.mark}
                  </span>
                </span>
                <h3 className="font-display mt-4 text-2xl uppercase leading-none text-white">
                  {stack.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-500">{stack.desc}</p>
              </button>
            );
          })}
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {active.items.map((item) => (
            <span
              key={item}
              className={`${radiusPill} border border-zinc-800 bg-zinc-950 px-3 py-1.5 text-xs text-zinc-400`}
            >
              {item}
            </span>
          ))}
        </div>

        <p className="mt-8 text-center text-[10px] uppercase tracking-[0.3em] text-zinc-600">
          Channel: {active.longTitle}
        </p>
      </div>
    </section>
  );
}
