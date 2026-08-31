"use client";

import { radiusPill } from "@/lib/responsive";

type ProcessViewToggleProps = {
  mode: "normal" | "3d";
  onChange: (mode: "normal" | "3d") => void;
  threeDLabel?: string;
  ariaLabel?: string;
};

export function ProcessViewToggle({
  mode,
  onChange,
  threeDLabel = "3D solar",
  ariaLabel = "Process section view",
}: ProcessViewToggleProps) {
  return (
    <div
      className={`inline-flex ${radiusPill} border border-zinc-800 bg-zinc-950 p-1`}
      role="group"
      aria-label={ariaLabel}
    >
      <button
        type="button"
        onClick={() => onChange("normal")}
        aria-pressed={mode === "normal"}
        className={`${radiusPill} px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.22em] transition-colors ${
          mode === "normal"
            ? "bg-[#f0ebe3] text-zinc-950"
            : "text-zinc-500 hover:text-zinc-300"
        }`}
      >
        Normal
      </button>
      <button
        type="button"
        onClick={() => onChange("3d")}
        aria-pressed={mode === "3d"}
        className={`${radiusPill} px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.22em] transition-colors ${
          mode === "3d"
            ? "bg-[#f0ebe3] text-zinc-950"
            : "text-zinc-500 hover:text-zinc-300"
        }`}
      >
        {threeDLabel}
      </button>
    </div>
  );
}
