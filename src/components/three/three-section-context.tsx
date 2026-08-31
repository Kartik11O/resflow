"use client";

import { createContext, useContext } from "react";
import type { ModelPartId } from "@/lib/process-parts";

export type { ModelPartId };

type ThreeSectionContextValue = {
  container: HTMLElement | null;
  activePart: ModelPartId | null;
  setActivePart: (id: ModelPartId | null) => void;
  scrollProgress: number;
  setScrollProgress: (value: number) => void;
};

export const ThreeSectionContext = createContext<ThreeSectionContextValue>({
  container: null,
  activePart: null,
  setActivePart: () => {},
  scrollProgress: 0,
  setScrollProgress: () => {},
});

export function useThreeSection() {
  return useContext(ThreeSectionContext);
}
