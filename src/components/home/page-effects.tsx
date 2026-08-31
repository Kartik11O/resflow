"use client";

import { usePerformance } from "@/components/providers/performance-provider";
import { ScrollParallaxLayers } from "@/components/home/scroll-parallax-layers";
import { MouseGlow } from "@/components/home/mouse-glow";
import { ScrollProgress } from "@/components/home/scroll-progress";

export function PageEffects() {
  const { enableHeavyFx, isPhone, ready } = usePerformance();

  if (!ready || isPhone) return null;

  return (
    <>
      {enableHeavyFx && (
        <>
          <ScrollParallaxLayers />
          <MouseGlow />
        </>
      )}
      <ScrollProgress />
    </>
  );
}
