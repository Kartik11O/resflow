"use client";

import { useScroll, useSpring, type MotionValue } from "framer-motion";
import { usePerformance } from "@/components/providers/performance-provider";
import { scrollSpringHigh, scrollSpringLow } from "@/lib/performance";

type ScrollOptions = Parameters<typeof useScroll>[0];

export function useAdaptiveScroll(options?: ScrollOptions): MotionValue<number> {
  const { isLowEnd } = usePerformance();
  const { scrollYProgress } = useScroll(options);
  const smooth = useSpring(scrollYProgress, isLowEnd ? scrollSpringLow : scrollSpringHigh);
  return isLowEnd ? scrollYProgress : smooth;
}
