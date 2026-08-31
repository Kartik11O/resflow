"use client";

import dynamic from "next/dynamic";
import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { gsap } from "@/lib/gsap";
import { ThreeSectionContext, type ModelPartId } from "@/components/three/three-section-context";
import { PARTS } from "@/lib/process-parts";
import { useScrollControl } from "@/components/home/smooth-scroll-provider";
import { usePerformance } from "@/components/providers/performance-provider";
import { SplitTextReveal } from "@/components/home/split-text-reveal";
import { ProcessViewToggle } from "@/components/home/process-view-toggle";
import { siteContainer, sectionNavClearance } from "@/lib/responsive";
import { fadeUp, scrollTransition, viewportOnce } from "@/lib/motion";

const PortfolioCanvas = dynamic(
  () =>
    import("@/components/three/portfolio-scene").then((mod) => ({
      default: mod.PortfolioCanvas,
    })),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center bg-[#070707]">
        <span className="text-[10px] uppercase tracking-[0.45em] text-zinc-600">Loading scene…</span>
      </div>
    ),
  },
);

export function ThreeModel3D({
  onSwitchToNormal,
}: {
  onSwitchToNormal: () => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerEl, setContainerEl] = useState<HTMLElement | null>(null);
  const [activePart, setActivePart] = useState<ModelPartId | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const scrollControl = useScrollControl();
  const { enableScrollPin, sectionHeights } = usePerformance();

  const togglePart = useCallback((id: ModelPartId) => {
    setActivePart((prev) => (prev === id ? null : id));
    gsap.fromTo(
      `.part-pill-${id}`,
      { scale: 1 },
      { scale: 1.06, duration: 0.2, yoyo: true, repeat: 1, ease: "power2.out" },
    );
  }, []);

  const activeMeta = PARTS.find((p) => p.id === activePart);
  const pinned = enableScrollPin;

  return (
    <ThreeSectionContext.Provider
      value={{
        container: containerEl,
        activePart,
        setActivePart,
        scrollProgress,
        setScrollProgress,
      }}
    >
      <div
        ref={(node) => {
          containerRef.current = node;
          setContainerEl(node);
        }}
        className="relative border-y border-zinc-800/80 bg-[#070707]"
        id="model-3d"
        style={{ height: pinned ? sectionHeights.model3d : undefined }}
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

        <div
          className={
            pinned
              ? "sticky top-0 h-screen w-full overflow-hidden"
              : "relative min-h-[70vh] w-full overflow-hidden sm:min-h-[80vh]"
          }
        >
          <div className="absolute inset-0">
            <PortfolioCanvas />
          </div>

          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,transparent_25%,#070707_72%)]" />

          <div className={`pointer-events-none absolute inset-x-0 top-0 z-10 pt-6 sm:pt-10 ${siteContainer}`}>
            <div className="pointer-events-auto flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={viewportOnce}
                  transition={scrollTransition}
                  className="text-[10px] uppercase tracking-[0.45em] text-zinc-600"
                >
                  ( How we work )
                </motion.p>
                <SplitTextReveal
                  as="h2"
                  text="Built to Flow"
                  mode="words"
                  stagger={0.08}
                  className="font-display mt-3 block max-w-2xl text-4xl uppercase leading-none text-white sm:text-5xl lg:text-6xl"
                />
                <motion.p
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportOnce}
                  transition={scrollTransition}
                  className="mt-4 max-w-md text-sm leading-relaxed text-zinc-500"
                >
                  Planets orbit the sun on their own paths · click a button to bring one to the front.
                </motion.p>
              </div>
              <ProcessViewToggle mode="3d" onChange={(mode) => mode === "normal" && onSwitchToNormal()} />
            </div>
          </div>

          <div className="pointer-events-auto absolute inset-x-0 bottom-0 z-10 border-t border-zinc-800/80 bg-gradient-to-t from-[#070707] via-[#070707]/95 to-transparent pb-8 pt-10 sm:pb-10">
            <div className={`${siteContainer} ${sectionNavClearance}`}>
              <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                <div className="flex flex-wrap gap-2.5">
                  {PARTS.map((part) => {
                    const isActive = activePart === part.id;
                    return (
                      <motion.button
                        key={part.id}
                        type="button"
                        onClick={() => togglePart(part.id)}
                        whileHover={{ scale: 1.03, y: -2 }}
                        whileTap={{ scale: 0.97 }}
                        className={`part-pill-${part.id} flex items-center gap-3 rounded-2xl border px-3 py-2.5 backdrop-blur-md transition-colors sm:px-4 sm:py-3 ${
                          isActive
                            ? "border-white/25 bg-zinc-900/95 shadow-[0_0_24px_rgba(255,255,255,0.06)]"
                            : "border-zinc-800 bg-zinc-950/90 hover:border-zinc-600"
                        }`}
                      >
                        <span
                          className={`relative h-9 w-9 shrink-0 overflow-hidden rounded-full border sm:h-10 sm:w-10 ${
                            isActive ? "border-white/30" : "border-zinc-700"
                          }`}
                          style={{ boxShadow: isActive ? `0 0 12px ${part.accent}55` : undefined }}
                        >
                          <Image
                            src={part.texture}
                            alt={part.planet}
                            fill
                            sizes="40px"
                            className="object-cover"
                          />
                        </span>
                        <span className="text-left">
                          <span
                            className={`block text-[10px] uppercase tracking-[0.25em] sm:text-xs ${
                              isActive ? "text-white" : "text-zinc-400"
                            }`}
                          >
                            {part.label}
                          </span>
                          <span className="mt-0.5 block text-[9px] tracking-wide text-zinc-600">
                            {part.planet}
                          </span>
                        </span>
                      </motion.button>
                    );
                  })}
                </div>

                <AnimatePresence mode="wait">
                  {activeMeta && (
                    <motion.div
                      key={activeMeta.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      className="flex max-w-sm gap-4 rounded-2xl border border-zinc-800 bg-zinc-950/95 p-4 backdrop-blur-md sm:p-5"
                    >
                      <span
                        className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-zinc-700"
                        style={{ boxShadow: `0 0 20px ${activeMeta.accent}44` }}
                      >
                        <Image
                          src={activeMeta.texture}
                          alt={activeMeta.planet}
                          fill
                          sizes="56px"
                          className="object-cover"
                        />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[10px] uppercase tracking-[0.35em] text-zinc-500">
                          {activeMeta.planet} · {activeMeta.label}
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-zinc-300">{activeMeta.hint}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {pinned && (
                <div className="mt-5 flex items-center gap-4">
                  <span className="hidden text-[10px] uppercase tracking-[0.3em] text-zinc-600 sm:inline">
                    Scroll
                  </span>
                  <div className="h-px flex-1 overflow-hidden rounded-full bg-zinc-900">
                    <motion.div
                      className="h-full bg-[#f0ebe3]/50"
                      style={{ width: `${scrollProgress * 100}%` }}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => scrollControl?.scrollTo("#skills")}
                    className="shrink-0 text-[10px] uppercase tracking-[0.28em] text-zinc-500 transition-colors hover:text-white"
                  >
                    Continue →
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </ThreeSectionContext.Provider>
  );
}
