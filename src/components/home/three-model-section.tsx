"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { ProcessFlow } from "@/components/home/process-flow";

const ThreeModel3D = dynamic(
  () => import("@/components/home/three-model-3d").then((m) => ({ default: m.ThreeModel3D })),
  {
    ssr: false,
    loading: () => (
      <section
        id="model-3d"
        className="flex min-h-[50vh] items-center justify-center border-y border-zinc-800/80 bg-[#070707]"
      >
        <p className="text-[10px] uppercase tracking-[0.45em] text-zinc-600">Loading 3D solar system…</p>
      </section>
    ),
  },
);

export function ThreeModelSection() {
  const [mode, setMode] = useState<"normal" | "3d">("normal");

  if (mode === "3d") {
    return <ThreeModel3D onSwitchToNormal={() => setMode("normal")} />;
  }

  return <ProcessFlow onSwitchTo3d={() => setMode("3d")} />;
}
