"use client";

import {
  createContext,
  useContext,
  useLayoutEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { MotionConfig } from "framer-motion";
import {
  detectPerformanceFlags,
  MOBILE_SAFE_FLAGS,
  SECTION_HEIGHTS,
  type PerformanceFlags,
  type PerformanceTier,
} from "@/lib/performance";

type PerformanceContextValue = PerformanceFlags & {
  ready: boolean;
  sectionHeights: (typeof SECTION_HEIGHTS)[PerformanceTier];
};

const PerformanceContext = createContext<PerformanceContextValue>({
  ...MOBILE_SAFE_FLAGS,
  ready: false,
  sectionHeights: SECTION_HEIGHTS.low,
});

export function usePerformance() {
  return useContext(PerformanceContext);
}

export function PerformanceProvider({ children }: { children: ReactNode }) {
  const [flags, setFlags] = useState<PerformanceFlags>(() => detectPerformanceFlags());
  const [ready, setReady] = useState(false);

  useLayoutEffect(() => {
    setFlags(detectPerformanceFlags());
    setReady(true);

    const refresh = () => setFlags(detectPerformanceFlags());
    window.addEventListener("resize", refresh);

    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    motionMq.addEventListener("change", refresh);

    return () => {
      window.removeEventListener("resize", refresh);
      motionMq.removeEventListener("change", refresh);
    };
  }, []);

  const value = useMemo<PerformanceContextValue>(() => {
    return {
      ...flags,
      ready,
      sectionHeights: SECTION_HEIGHTS[flags.tier],
    };
  }, [flags, ready]);

  return (
    <PerformanceContext.Provider value={value}>
      <MotionConfig reducedMotion={flags.isPhone ? "always" : "never"}>
        {children}
      </MotionConfig>
    </PerformanceContext.Provider>
  );
}
