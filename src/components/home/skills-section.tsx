"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { SkillsFlow } from "@/components/home/skills-flow";

const Skills3D = dynamic(() => import("@/components/home/skills-scroll-pin"), {
    ssr: false,
    loading: () => (
      <section
        id="skills"
        className="flex min-h-[50vh] items-center justify-center border-t border-zinc-900 bg-[#0a0a0a]"
      >
        <p className="text-[10px] uppercase tracking-[0.45em] text-zinc-600">Loading 3D stacks…</p>
      </section>
    ),
  },
);

export function SkillsSection() {
  const [mode, setMode] = useState<"normal" | "3d">("normal");

  if (mode === "3d") {
    return <Skills3D onSwitchToNormal={() => setMode("normal")} />;
  }

  return <SkillsFlow onSwitchTo3d={() => setMode("3d")} />;
}
