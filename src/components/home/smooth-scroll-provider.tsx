"use client";

import { createContext, useCallback, useContext, useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePerformance } from "@/components/providers/performance-provider";
import { registerGsap } from "@/lib/gsap";

type ScrollTarget = number | string | HTMLElement;

type ScrollContextValue = {
  scrollTo: (target: ScrollTarget, options?: { immediate?: boolean }) => void;
};

const ScrollContext = createContext<ScrollContextValue | null>(null);

export function useScrollControl() {
  return useContext(ScrollContext);
}

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const { enableScrollPin, ready } = usePerformance();

  useEffect(() => {
    if (!ready || !enableScrollPin) {
      ScrollTrigger.getAll().forEach((st) => st.kill());
      return;
    }

    registerGsap();
    ScrollTrigger.refresh();

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, [enableScrollPin, ready]);

  const scrollTo = useCallback((target: ScrollTarget, options?: { immediate?: boolean }) => {
    const behavior = options?.immediate ? "auto" : "smooth";

    if (typeof target === "number") {
      window.scrollTo({ top: target, behavior });
      return;
    }

    const el = typeof target === "string" ? document.querySelector(target) : target;
    el?.scrollIntoView({ behavior, block: "start" });
  }, []);

  return <ScrollContext.Provider value={{ scrollTo }}>{children}</ScrollContext.Provider>;
}
