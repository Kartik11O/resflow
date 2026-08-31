"use client";

import { useState } from "react";
import { PARTS, type ModelPartId } from "@/lib/process-parts";
import { siteContainer, radiusCard } from "@/lib/responsive";
import { ProcessViewToggle } from "@/components/home/process-view-toggle";
import { ProcessPlayVisual } from "@/components/home/process-play-visual";
import { usePerformance } from "@/components/providers/performance-provider";
import { MobileEyebrow, MobileSectionTitle } from "@/components/home/mobile/mobile-chrome";

const STEP_NUMS = ["01", "02", "03", "04"];

const STEP_MARKS: Record<ModelPartId, string> = {
  design: "✦",
  develop: "</>",
  motion: "~",
  launch: "↑",
};

function ProcessStepCards({
  activePart,
  onSelect,
  compact,
}: {
  activePart: ModelPartId;
  onSelect: (id: ModelPartId) => void;
  compact?: boolean;
}) {
  return (
    <div className={compact ? "grid grid-cols-2 gap-2" : "grid gap-3 sm:grid-cols-2 lg:grid-cols-4"}>
      {PARTS.map((part, i) => {
        const isActive = activePart === part.id;
        return (
          <button
            key={part.id}
            type="button"
            onClick={() => onSelect(part.id)}
            className={`process-squish cursor-pointer ${radiusCard} border text-left transition-colors duration-200 ${
              compact ? "p-4" : "p-5"
            } ${
              isActive
                ? "border-white/30 bg-zinc-900"
                : "border-zinc-800 bg-zinc-950 hover:border-zinc-600"
            }`}
            style={{ boxShadow: isActive ? `0 0 0 1px ${part.accent}55` : undefined }}
          >
            <span className="flex items-center justify-between">
              <span
                className={`font-display leading-none tracking-wide ${
                  compact ? "text-lg" : "text-xl"
                } ${isActive ? "text-white" : "text-zinc-300"}`}
              >
                {STEP_NUMS[i]}
              </span>
              <span
                className={`font-display leading-none ${compact ? "text-base" : "text-lg"}`}
                style={{ color: isActive ? part.accent : "#71717a" }}
              >
                {STEP_MARKS[part.id]}
              </span>
            </span>
            <h3
              className={`font-display uppercase leading-none text-white ${
                compact ? "mt-3 text-xl" : "mt-4 text-2xl"
              }`}
            >
              {part.label}
            </h3>
            <p className={`leading-relaxed text-zinc-500 ${compact ? "mt-2 text-xs" : "mt-3 text-sm"}`}>
              {part.hint}
            </p>
          </button>
        );
      })}
    </div>
  );
}

function ProcessMobile({
  activePart,
  onSelect,
}: {
  activePart: ModelPartId;
  onSelect: (id: ModelPartId) => void;
}) {
  const activeMeta = PARTS.find((p) => p.id === activePart) ?? PARTS[0];

  return (
    <section
      id="model-3d"
      className="relative overflow-hidden border-y border-zinc-800/80 bg-[#070707] px-6 py-16"
    >
      <MobileEyebrow index="04">How we work</MobileEyebrow>
      <MobileSectionTitle className="mt-4">Built to Flow</MobileSectionTitle>
      <p className="mt-3 max-w-sm text-sm leading-relaxed text-zinc-500">
        Four steps from idea to launch. Tap a step and the scene follows.
      </p>

      <div className="mt-7">
        <ProcessPlayVisual activePart={activePart} />
      </div>

      <div className="mt-5">
        <ProcessStepCards activePart={activePart} onSelect={onSelect} compact />
      </div>

      {activeMeta && (
        <p className="mt-6 text-center text-[10px] uppercase tracking-[0.3em] text-zinc-500">
          Now playing: {activeMeta.label}
        </p>
      )}
    </section>
  );
}

export function ProcessFlow({
  onSwitchTo3d,
}: {
  onSwitchTo3d: () => void;
}) {
  const [activePart, setActivePart] = useState<ModelPartId>(PARTS[0]?.id ?? "design");
  const activeMeta = PARTS.find((p) => p.id === activePart) ?? PARTS[0];
  const { isPhone } = usePerformance();

  if (isPhone) {
    return <ProcessMobile activePart={activePart} onSelect={setActivePart} />;
  }

  return (
    <section
      id="model-3d"
      className="relative overflow-hidden border-y border-zinc-800/80 bg-[#070707]"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

      <div className={`${siteContainer} py-16 sm:py-20 lg:py-24`}>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.45em] text-zinc-600">
              ( How we work )
            </p>
            <h2 className="font-display mt-3 text-[clamp(2.75rem,5vw,5.5rem)] uppercase leading-none tracking-tight text-white">
              Built to Flow
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-500 sm:text-base">
              Four steps from idea to launch. Playful by default — switch to 3D solar if you want the orbiting scene.
            </p>
          </div>
          <ProcessViewToggle mode="normal" onChange={(mode) => mode === "3d" && onSwitchTo3d()} />
        </div>

        <div className="mt-10">
          <ProcessPlayVisual activePart={activePart} />
        </div>

        <div className="mt-8">
          <ProcessStepCards activePart={activePart} onSelect={setActivePart} />
        </div>

        {activeMeta && (
          <p className="mt-8 text-center text-[10px] uppercase tracking-[0.3em] text-zinc-600">
            Now playing: {activeMeta.label}
          </p>
        )}
      </div>
    </section>
  );
}
