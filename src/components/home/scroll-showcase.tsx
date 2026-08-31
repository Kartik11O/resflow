"use client";

import { useRef } from "react";
import { motion, useTransform } from "framer-motion";
import { useAdaptiveScroll } from "@/hooks/use-adaptive-scroll";
import { usePerformance } from "@/components/providers/performance-provider";
import { ScrollShowcaseStatic } from "@/components/home/scroll-showcase-static";
import {
  sectionNavClearance,
  showcaseRingInner,
  showcaseRingOuter,
  siteGutterLeft,
} from "@/lib/responsive";

const phases = [{ word: "Innovating" }, { word: "Empowering" }, { word: "Delivering" }];

export function ScrollShowcase() {
  const { enableScrollPin } = usePerformance();

  if (!enableScrollPin) {
    return <ScrollShowcaseStatic />;
  }

  return <ScrollShowcasePinned />;
}

function ScrollShowcasePinned() {
  const containerRef = useRef<HTMLDivElement>(null);
  const smooth = useAdaptiveScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });
  const { sectionHeights, isLowEnd } = usePerformance();

  const headerOpacity = useTransform(smooth, [0, 0.1], [1, 0]);

  const zoomScale = useTransform(
    smooth,
    [0, 0.16, 0.28],
    isLowEnd ? [0.88, 1.05, 1.25] : [0.82, 1, 1.35],
  );
  const zoomOpacity = useTransform(smooth, [0, 0.05, 0.22, 0.32], [0, 1, 1, 0]);
  const zoomY = useTransform(smooth, [0, 0.22], [28, 0]);

  const ringRotate = useTransform(smooth, [0, 1], [0, 180]);
  const ringRotateReverse = useTransform(ringRotate, (r) => -r * 1.4);
  const ringScale = useTransform(smooth, [0, 0.28, 0.55, 1], [0.85, 1, 1.15, 1.25]);
  const ringOpacity = useTransform(smooth, [0.38, 0.48], [1, 0]);

  const phase2Opacity = useTransform(smooth, [0.24, 0.32, 0.4, 0.48], [0, 1, 1, 0]);
  const word1Y = useTransform(smooth, [0.26, 0.38], [48, 0]);
  const word2Y = useTransform(smooth, [0.28, 0.4], [56, 0]);
  const word3Y = useTransform(smooth, [0.3, 0.42], [48, 0]);
  const word1Opacity = useTransform(smooth, [0.26, 0.36], [0, 1]);
  const word2Opacity = useTransform(smooth, [0.28, 0.38], [0, 1]);
  const word3Opacity = useTransform(smooth, [0.3, 0.4], [0, 1]);
  const word1X = useTransform(smooth, [0.38, 0.46], [0, -72]);
  const word2Scale = useTransform(smooth, [0.38, 0.46], [1, 1.08]);
  const word3X = useTransform(smooth, [0.38, 0.46], [0, 72]);

  const bgLight = useTransform(smooth, [0.48, 0.56, 0.62, 0.74, 0.82], [0, 0.4, 1, 1, 0]);
  const phase3Opacity = useTransform(smooth, [0.56, 0.64, 0.76, 0.84], [0, 1, 1, 0]);
  const labelOpacity = useTransform(bgLight, [0.5, 0.68], [0, 1]);
  const statColor = useTransform(bgLight, [0.45, 0.72], ["#f0ebe3", "#0a0a0a"]);
  const statMuted = useTransform(bgLight, [0.45, 0.72], ["#a1a1aa", "#52525b"]);
  const stat1Y = useTransform(smooth, [0.58, 0.68], [40, 0]);
  const stat2Y = useTransform(smooth, [0.62, 0.72], [40, 0]);
  const stat3Y = useTransform(smooth, [0.66, 0.76], [40, 0]);
  const stat1Scale = useTransform(smooth, [0.58, 0.68], [0.94, 1]);
  const stat2Scale = useTransform(smooth, [0.62, 0.72], [0.94, 1]);
  const stat3Scale = useTransform(smooth, [0.66, 0.76], [0.94, 1]);

  const exitScale = useTransform(smooth, [0.84, 0.96], [1.04, 1.2]);
  const exitOpacity = useTransform(smooth, [0.88, 1], [1, 0]);
  const hintOpacity = useTransform(smooth, [0, 0.06, 0.12], [1, 1, 0]);

  const stats = [
    { value: "50+", label: "Projects shipped", y: stat1Y, scale: stat1Scale },
    { value: "5yr", label: "Experience", y: stat2Y, scale: stat2Scale },
    { value: "100%", label: "Client focus", y: stat3Y, scale: stat3Scale },
  ];

  return (
    <div
      ref={containerRef}
      className="relative"
      id="showcase"
      style={{ height: sectionHeights.showcase }}
    >
      <motion.div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden bg-[#0a0a0a]">
        <motion.div
          style={{ opacity: headerOpacity }}
          className={`absolute top-8 z-10 hidden items-center gap-4 lg:flex ${siteGutterLeft}`}
        >
          <span className="font-display text-2xl leading-none text-zinc-800">02</span>
          <p className="text-[10px] uppercase tracking-[0.45em] text-zinc-600">The story</p>
        </motion.div>

        <motion.div
          style={{ rotate: ringRotate, scale: ringScale, opacity: ringOpacity }}
          className={showcaseRingOuter}
        />
        <motion.div
          style={{ rotate: ringRotateReverse, scale: ringScale, opacity: ringOpacity }}
          className={showcaseRingInner}
        />

        <motion.div
          style={{ opacity: bgLight }}
          className="pointer-events-none absolute inset-0 z-[1] bg-[#f0ebe3]"
          aria-hidden
        />

        <motion.div
          style={{ scale: zoomScale, opacity: zoomOpacity, y: zoomY }}
          className="pointer-events-none absolute inset-0 z-[2] flex items-center justify-center"
        >
          <span className="font-display text-[clamp(4.5rem,7vw,11rem)] uppercase leading-none tracking-tight text-[#f0ebe3]">
            Portfolio
          </span>
        </motion.div>

        <motion.div
          style={{ opacity: phase2Opacity }}
          className="pointer-events-none absolute inset-0 z-[2] flex flex-col items-center justify-center gap-2 px-6 sm:gap-3"
        >
          <motion.span
            style={{ y: word1Y, x: word1X, opacity: word1Opacity }}
            className="font-display text-[clamp(2.25rem,4.5vw,5rem)] uppercase leading-none tracking-tight text-[#f0ebe3]"
          >
            {phases[0].word}
          </motion.span>
          <motion.span
            style={{ y: word2Y, scale: word2Scale, opacity: word2Opacity }}
            className="font-display text-[clamp(2.75rem,5.5vw,6.5rem)] uppercase leading-none tracking-tight text-white"
          >
            {phases[1].word}
          </motion.span>
          <motion.span
            style={{ y: word3Y, x: word3X, opacity: word3Opacity }}
            className="font-display text-[clamp(2.25rem,4.5vw,5rem)] uppercase leading-none tracking-tight text-zinc-400"
          >
            {phases[2].word}
          </motion.span>
        </motion.div>

        <motion.div
          style={{ opacity: phase3Opacity }}
          className={`absolute inset-0 z-[3] flex flex-col items-center justify-center px-6 ${sectionNavClearance}`}
        >
          <motion.p
            style={{ opacity: labelOpacity }}
            className="mb-10 text-center text-xs uppercase tracking-[0.35em] text-zinc-900"
          >
            What I bring to every project
          </motion.p>

          <div className="grid w-full max-w-4xl gap-8 sm:grid-cols-3">
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                style={{ y: stat.y, scale: stat.scale }}
                className="text-center"
              >
                <motion.p
                  style={{ color: statColor }}
                  className="font-display text-5xl leading-none sm:text-6xl"
                >
                  {stat.value}
                </motion.p>
                <motion.p
                  style={{ color: statMuted }}
                  className="mt-3 text-sm uppercase tracking-widest"
                >
                  {stat.label}
                </motion.p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          style={{ scale: exitScale, opacity: exitOpacity }}
          className="pointer-events-none absolute inset-0 z-[4] flex items-center justify-center bg-[#0a0a0a]"
        >
          <span className="font-display text-[clamp(3.5rem,6vw,8rem)] uppercase text-white">
            Let&apos;s build
          </span>
        </motion.div>

        <motion.div
          style={{ opacity: hintOpacity }}
          className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2 text-center"
        >
          <p className="text-[10px] uppercase tracking-[0.4em] text-zinc-600">
            Scroll
          </p>
          {!isLowEnd && (
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
              className="mx-auto mt-3 h-8 w-px bg-gradient-to-b from-zinc-500 to-transparent"
            />
          )}
        </motion.div>

        <motion.div
          style={{ scaleX: smooth }}
          className="absolute bottom-0 left-0 right-0 h-px origin-left bg-white/25"
        />
      </motion.div>
    </div>
  );
}
