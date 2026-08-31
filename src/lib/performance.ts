export type PerformanceTier = "high" | "low";

type NavigatorWithMemory = Navigator & { deviceMemory?: number };

export type PerformanceFlags = {
  tier: PerformanceTier;
  isPhone: boolean;
  isLowEnd: boolean;
  enableWebGL: boolean;
  enableHeavyFx: boolean;
  enableScrollPin: boolean;
  enableInfiniteAnimations: boolean;
};

/** SSR + first-paint default — avoids shipping scroll-pinned layouts to phones. */
export const MOBILE_SAFE_FLAGS: PerformanceFlags = {
  tier: "low",
  isPhone: true,
  isLowEnd: true,
  enableWebGL: false,
  enableHeavyFx: false,
  enableScrollPin: false,
  enableInfiniteAnimations: false,
};

export function detectPerformanceFlags(): PerformanceFlags {
  if (typeof window === "undefined") {
    return MOBILE_SAFE_FLAGS;
  }

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const narrowViewport = window.matchMedia("(max-width: 768px)").matches;

  /**
   * Touch-primary layout (phones / tablets in portrait).
   * Do NOT use `(pointer: coarse)` alone — Windows touchscreen laptops and
   * hybrid PCs report coarse touch alongside a fine mouse, which wrongly
   * disabled the desktop solar-system section.
   */
  const touchPrimary =
    window.matchMedia("(hover: none) and (pointer: coarse)").matches &&
    window.matchMedia("(max-width: 1024px)").matches;

  /** Wide screens with mouse/trackpad → always desktop layout */
  const prefersDesktopLayout =
    window.matchMedia("(min-width: 769px)").matches &&
    window.matchMedia("(any-pointer: fine)").matches;

  const isPhone = prefersDesktopLayout ? false : narrowViewport || touchPrimary;

  const cores = navigator.hardwareConcurrency ?? 8;
  const memory = (navigator as NavigatorWithMemory).deviceMemory ?? 8;

  const isLowEnd = reducedMotion || isPhone || cores <= 4 || memory <= 4;
  const tier: PerformanceTier = isLowEnd ? "low" : "high";

  return {
    tier,
    isPhone,
    isLowEnd,
    enableWebGL: !isLowEnd,
    enableHeavyFx: !isLowEnd,
    enableScrollPin: !isPhone && !reducedMotion,
    enableInfiniteAnimations: !isPhone && !reducedMotion,
  };
}

/** @deprecated Use detectPerformanceFlags */
export function detectPerformanceTier(): PerformanceTier {
  return detectPerformanceFlags().tier;
}

export const SECTION_HEIGHTS = {
  high: {
    showcase: "min(200vh, 1800px)",
    skills: "min(280vh, 2200px)",
    model3d: "min(200vh, 1800px)",
  },
  low: {
    showcase: "auto",
    skills: "auto",
    model3d: "auto",
  },
} as const;

export const scrollSpringHigh = { stiffness: 55, damping: 26 };
export const scrollSpringLow = { stiffness: 400, damping: 40 };
