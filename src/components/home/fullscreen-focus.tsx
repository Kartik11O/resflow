"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useScrollControl } from "@/components/home/smooth-scroll-provider";
import { scrollSpring } from "@/lib/motion";

const RING_COUNT = 12;

const PHASES = [
  {
    id: "focus",
    word: "Focus",
    scroll: 0.2,
    range: [0.06, 0.16, 0.3, 0.4] as [number, number, number, number],
    tagline: "Clarity before code",
    detail: "Define the problem. Strip the noise. Know what matters before a single pixel moves.",
    nodes: [
      { id: "research", label: "Research", hint: "User & market clarity" },
      { id: "scope", label: "Scope", hint: "Cut what doesn't ship" },
      { id: "vision", label: "Vision", hint: "One sharp direction" },
    ],
  },
  {
    id: "build",
    word: "Build",
    scroll: 0.52,
    range: [0.34, 0.44, 0.56, 0.66] as [number, number, number, number],
    tagline: "Craft with intent",
    detail: "React, Next.js, motion, and APIs — built fast, built right, built to scale.",
    nodes: [
      { id: "frontend", label: "Frontend", hint: "Interfaces that feel alive" },
      { id: "backend", label: "Backend", hint: "APIs & data layers" },
      { id: "motion", label: "Motion", hint: "Scroll & interaction" },
    ],
  },
  {
    id: "ship",
    word: "Ship",
    scroll: 0.82,
    range: [0.62, 0.72, 0.84, 0.94] as [number, number, number, number],
    tagline: "Launch & iterate",
    detail: "Deploy to production, measure impact, refine — the loop never stops.",
    nodes: [
      { id: "deploy", label: "Deploy", hint: "Vercel & CI/CD" },
      { id: "test", label: "Test", hint: "Real users, real data" },
      { id: "grow", label: "Grow", hint: "Ship the next version" },
    ],
  },
] as const;

type PhaseId = (typeof PHASES)[number]["id"];

/** Orbit positions inside the safe zone — kept away from center tabs at the bottom */
const NODE_POSITIONS = [
  { x: "12%", y: "18%", float: { y: [-6, 8, -4, 0], x: [0, 5, -3, 0], rotate: [-3, 4, -2, 0] } },
  { x: "82%", y: "14%", float: { y: [5, -7, 4, 0], x: [-4, 0, 6, 0], rotate: [2, -5, 3, 0] } },
  { x: "68%", y: "58%", float: { y: [-5, 6, -8, 0], x: [6, -4, 2, 0], rotate: [-4, 2, -3, 0] } },
] as const;

const NODE_GLYPHS: Record<string, ReactNode> = {
  research: (
    <path d="M8 14a6 6 0 1 1 4.2-10.2M14 14l4 4" stroke="currentColor" strokeWidth="1.5" fill="none" />
  ),
  scope: (
    <path d="M4 8h12M4 12h8M4 16h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  ),
  vision: (
    <>
      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <path d="M12 3v2M12 19v2M3 12h2M19 12h2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </>
  ),
  frontend: (
    <path d="M7 8l-3 4 3 4M17 8l3 4-3 4M14 6l-4 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
  ),
  backend: (
    <>
      <rect x="5" y="5" width="14" height="5" rx="1" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <rect x="5" y="14" width="14" height="5" rx="1" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <circle cx="8" cy="7.5" r="0.75" fill="currentColor" />
      <circle cx="8" cy="16.5" r="0.75" fill="currentColor" />
    </>
  ),
  motion: (
    <path d="M4 14c3-8 6-8 9 0s6 8 9 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" />
  ),
  deploy: (
    <path d="M12 4v12M12 4l-4 4M12 4l4 4M4 18h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
  ),
  test: (
    <path d="M6 12l4 4 8-8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
  ),
  grow: (
    <path d="M4 16c4-10 8-10 12 0M12 6v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" />
  ),
};

function OrbitFieldSvg({ active }: { active: boolean }) {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden
    >
      <defs>
        <linearGradient id="orbit-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.08)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0.02)" />
        </linearGradient>
      </defs>

      {/* Connecting arcs between node anchors */}
      <motion.path
        d="M 14 22 Q 50 8 82 18"
        fill="none"
        stroke="url(#orbit-grad)"
        strokeWidth="0.15"
        strokeDasharray="1.2 1.8"
        animate={active ? { strokeDashoffset: [0, -12] } : { strokeDashoffset: 0 }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
      />
      <motion.path
        d="M 82 18 Q 78 42 66 58"
        fill="none"
        stroke="url(#orbit-grad)"
        strokeWidth="0.15"
        strokeDasharray="1.2 1.8"
        animate={active ? { strokeDashoffset: [0, 12] } : { strokeDashoffset: 0 }}
        transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
      />
      <motion.path
        d="M 14 22 Q 38 48 66 58"
        fill="none"
        stroke="url(#orbit-grad)"
        strokeWidth="0.12"
        strokeDasharray="0.8 2"
        animate={active ? { strokeDashoffset: [0, -10] } : { strokeDashoffset: 0 }}
        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
      />

      {/* Floating particles */}
      {[
        { cx: 22, cy: 30, r: 0.35, dur: 3.2, dy: 4 },
        { cx: 74, cy: 26, r: 0.28, dur: 4.1, dy: -5 },
        { cx: 58, cy: 48, r: 0.32, dur: 3.6, dy: 3 },
        { cx: 40, cy: 38, r: 0.22, dur: 5, dy: -4 },
        { cx: 88, cy: 44, r: 0.25, dur: 4.4, dy: 5 },
      ].map((p, i) => (
        <motion.circle
          key={i}
          cx={p.cx}
          cy={p.cy}
          r={p.r}
          fill="rgba(255,255,255,0.35)"
          animate={
            active
              ? {
                  cx: [p.cx, p.cx + 2, p.cx - 1, p.cx],
                  cy: [p.cy, p.cy + p.dy, p.cy - p.dy * 0.5, p.cy],
                  opacity: [0.2, 0.7, 0.4, 0.2],
                }
              : { opacity: 0.15 }
          }
          transition={{ duration: p.dur, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      {/* Orbital ring accents */}
      <motion.ellipse
        cx="50"
        cy="38"
        rx="34"
        ry="22"
        fill="none"
        stroke="rgba(255,255,255,0.06)"
        strokeWidth="0.12"
        strokeDasharray="2 3"
        animate={active ? { rotate: [0, 360] } : {}}
        transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: "50px 38px" }}
      />
    </svg>
  );
}

function NodeRingSvg({ expanded }: { expanded: boolean }) {
  return (
    <svg
      className="pointer-events-none absolute -inset-3 h-[calc(100%+24px)] w-[calc(100%+24px)]"
      viewBox="0 0 40 40"
      aria-hidden
    >
      <motion.circle
        cx="20"
        cy="20"
        r="17"
        fill="none"
        stroke="rgba(255,255,255,0.12)"
        strokeWidth="0.6"
        strokeDasharray="4 6"
        animate={{ rotate: 360 }}
        transition={{ duration: expanded ? 8 : 14, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: "20px 20px" }}
      />
      <motion.circle
        cx="20"
        cy="20"
        r="12"
        fill="none"
        stroke="rgba(255,255,255,0.08)"
        strokeWidth="0.4"
        animate={{ rotate: -360 }}
        transition={{ duration: expanded ? 6 : 10, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: "20px 20px" }}
      />
    </svg>
  );
}

function TunnelRing({
  index,
  scrollYProgress,
  pulse,
}: {
  index: number;
  scrollYProgress: MotionValue<number>;
  pulse: boolean;
}) {
  const offset = index / RING_COUNT;
  const scale = useTransform(scrollYProgress, [0, 1], [0.25 + offset * 0.55, 2.2 + offset * 1.6]);
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.12 + offset * 0.04, 0.5 + offset * 0.03, 1],
    [0, 0.5 - index * 0.025, 0.3 - index * 0.02, 0],
  );
  const rotate = useTransform(scrollYProgress, [0, 1], [index * 10, index * 10 + 160]);
  const z = useTransform(scrollYProgress, [0, 1], [-index * 70, index * 100]);
  const transform = useMotionTemplate`translateZ(${z}px)`;

  return (
    <motion.div
      style={{ scale, opacity, rotate, transform, transformStyle: "preserve-3d" }}
      animate={pulse ? { borderColor: "rgba(255,255,255,0.35)" } : { borderColor: "rgba(82,82,91,0.4)" }}
      className="pointer-events-none absolute left-1/2 top-1/2 h-[min(88vmin,780px)] w-[min(88vmin,780px)] -translate-x-1/2 -translate-y-1/2 rounded-full border"
    >
      <div className="absolute inset-[10%] rounded-full border border-dashed border-zinc-700/25" />
    </motion.div>
  );
}

function OrbitNode({
  nodeId,
  label,
  hint,
  x,
  y,
  float,
  active,
  expanded,
  onClick,
}: {
  nodeId: string;
  label: string;
  hint: string;
  x: string;
  y: string;
  float: { y: readonly number[]; x: readonly number[]; rotate: readonly number[] };
  active: boolean;
  expanded: boolean;
  onClick: () => void;
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      style={{ left: x, top: y }}
      animate={
        active
          ? {
              y: [...float.y],
              x: [...float.x],
              rotate: [...float.rotate],
              scale: expanded ? 1.12 : 1.04,
            }
          : { y: 0, x: 0, rotate: 0, scale: 1 }
      }
      transition={
        active
          ? { duration: 5 + float.y.length, repeat: Infinity, ease: "easeInOut" }
          : { duration: 0.4 }
      }
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.94 }}
      className={`pointer-events-auto absolute z-20 flex min-w-[92px] flex-col items-center rounded-2xl border px-4 py-3 text-center backdrop-blur-md transition-colors ${
        expanded
          ? "border-white/35 bg-white/10 shadow-[0_0_40px_rgba(255,255,255,0.12)]"
          : active
            ? "border-zinc-500/80 bg-zinc-900/90 shadow-[0_0_24px_rgba(255,255,255,0.06)]"
            : "border-zinc-800 bg-zinc-950/80 hover:border-zinc-600"
      }`}
      aria-expanded={expanded}
      aria-label={`${label}: ${hint}`}
    >
      <NodeRingSvg expanded={expanded} />

      <motion.svg
        viewBox="0 0 24 24"
        className="mb-2 h-5 w-5 text-zinc-400"
        animate={active ? { y: [0, -2, 0], opacity: [0.5, 1, 0.5] } : {}}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
      >
        {NODE_GLYPHS[nodeId]}
      </motion.svg>

      <span className="text-[10px] uppercase tracking-[0.3em] text-zinc-500">{label}</span>
      <AnimatePresence>
        {expanded && (
          <motion.span
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-2 overflow-hidden text-xs leading-snug text-zinc-300"
          >
            {hint}
          </motion.span>
        )}
      </AnimatePresence>
      {expanded && (
        <motion.span
          layoutId="node-dot"
          className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]"
        />
      )}
    </motion.button>
  );
}

function PhaseWord({
  phase,
  scrollYProgress,
  isActive,
  isSelected,
  onClick,
}: {
  phase: (typeof PHASES)[number];
  scrollYProgress: MotionValue<number>;
  isActive: boolean;
  isSelected: boolean;
  onClick: () => void;
}) {
  const opacity = useTransform(scrollYProgress, phase.range, [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, phase.range, [0.75, 1, 1, 1.15]);
  const z = useTransform(scrollYProgress, phase.range, [-180, 0, 0, 320]);
  const rotateX = useTransform(scrollYProgress, phase.range, [35, 0, 0, -25]);
  const transform = useMotionTemplate`translateZ(${z}px) rotateX(${rotateX}deg)`;
  const letters = phase.word.split("");

  return (
    <motion.button
      type="button"
      onClick={onClick}
      style={{ opacity, scale, transform, transformStyle: "preserve-3d" }}
      whileTap={{ scale: 0.97 }}
      className={`absolute inset-0 z-10 flex flex-col items-center justify-center px-6 ${
        isActive ? "pointer-events-auto cursor-pointer" : "pointer-events-none"
      }`}
      aria-label={`Go to ${phase.word} phase`}
    >
      <div className="flex items-center justify-center gap-1 sm:gap-2">
        {letters.map((letter, i) => (
          <motion.span
            key={letter + i}
            animate={{
              y: isActive ? 0 : 8,
              opacity: isActive ? 1 : 0.6,
            }}
            transition={{ delay: i * 0.04, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className={`font-display text-[clamp(3.5rem,16vw,11rem)] uppercase leading-[0.85] tracking-tight ${
              isSelected ? "text-white" : "text-zinc-200"
            }`}
          >
            {letter}
          </motion.span>
        ))}
      </div>

      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.45 }}
            className="mt-6 max-w-md text-center"
          >
            <p className="text-xs uppercase tracking-[0.4em] text-zinc-500">{phase.tagline}</p>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">{phase.detail}</p>
            <p className="mt-4 text-[10px] uppercase tracking-[0.35em] text-zinc-600">
              Tap nodes · switch phase below
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

function PhaseTabs({
  activePhase,
  selectedPhase,
  onSelect,
  onNext,
}: {
  activePhase: PhaseId;
  selectedPhase: PhaseId;
  onSelect: (id: PhaseId) => void;
  onNext: () => void;
}) {
  return (
    <div className="pointer-events-auto relative z-50 flex flex-wrap items-center justify-center gap-3">
      <div className="flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-950/95 p-1.5 shadow-[0_8px_32px_rgba(0,0,0,0.5)] backdrop-blur-md sm:gap-3 sm:p-2">
      {PHASES.map((phase) => {
        const isActive = activePhase === phase.id;
        const isSelected = selectedPhase === phase.id;

        return (
          <motion.button
            key={phase.id}
            type="button"
            onClick={() => onSelect(phase.id)}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            animate={{
              backgroundColor: isSelected ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0)",
              color: isSelected ? "#ffffff" : isActive ? "#d4d4d8" : "#71717a",
            }}
            className="relative rounded-full px-4 py-2 text-[10px] uppercase tracking-[0.3em] sm:px-5 sm:py-2.5 sm:text-xs"
          >
            {phase.word}
            {isActive && !isSelected && (
              <motion.span
                layoutId="phase-pulse"
                className="absolute inset-0 rounded-full border border-zinc-600"
              />
            )}
          </motion.button>
        );
      })}
      </div>
      <motion.button
        type="button"
        onClick={onNext}
        whileHover={{ scale: 1.05, borderColor: "rgba(255,255,255,0.25)" }}
        whileTap={{ scale: 0.94 }}
        className="rounded-full border border-zinc-700 bg-zinc-950/90 px-4 py-2.5 text-[10px] uppercase tracking-[0.3em] text-zinc-400 backdrop-blur-md sm:px-5 sm:text-xs"
      >
        Next →
      </motion.button>
    </div>
  );
}

function SkipControl({ onSkip, visible }: { onSkip: () => void; visible: boolean }) {
  return (
    <motion.button
      type="button"
      onClick={onSkip}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 12 }}
      whileHover={{ scale: 1.04, borderColor: "rgba(255,255,255,0.3)" }}
      whileTap={{ scale: 0.96 }}
      transition={{ duration: 0.35 }}
      className="pointer-events-auto fixed bottom-8 right-6 z-[60] rounded-full border border-zinc-700 bg-zinc-950/90 px-5 py-2.5 text-xs uppercase tracking-[0.25em] text-zinc-300 backdrop-blur-md sm:bottom-10 sm:right-10"
      aria-label="Skip to skills section"
    >
      Skip →
    </motion.button>
  );
}

function getPhaseFromProgress(progress: number): PhaseId {
  if (progress < 0.38) return "focus";
  if (progress < 0.72) return "build";
  return "ship";
}

export function FullscreenFocus() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollControl = useScrollControl();
  const [showSkip, setShowSkip] = useState(false);
  const [activePhase, setActivePhase] = useState<PhaseId>("focus");
  const [selectedPhase, setSelectedPhase] = useState<PhaseId>("focus");
  const [expandedNode, setExpandedNode] = useState<string | null>(null);
  const [ringPulse, setRingPulse] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smooth = useSpring(scrollYProgress, scrollSpring);

  const skip = useCallback(() => {
    scrollControl?.scrollTo("#skills", { immediate: false });
  }, [scrollControl]);

  const goToPhase = useCallback(
    (phaseId: PhaseId) => {
      const phase = PHASES.find((p) => p.id === phaseId);
      const el = containerRef.current;
      if (!phase || !el) return;

      setSelectedPhase(phaseId);
      setExpandedNode(null);
      setRingPulse(true);
      window.setTimeout(() => setRingPulse(false), 600);

      const target = el.offsetTop + (el.offsetHeight - window.innerHeight) * phase.scroll;
      scrollControl?.scrollTo(target, { immediate: false });
    },
    [scrollControl],
  );

  useMotionValueEvent(smooth, "change", (v) => {
    setShowSkip(v > 0.02 && v < 0.98);
    setActivePhase(getPhaseFromProgress(v));
  });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") skip();
      if (e.key === "1") goToPhase("focus");
      if (e.key === "2") goToPhase("build");
      if (e.key === "3") goToPhase("ship");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [skip, goToPhase]);

  const vignetteOpacity = useTransform(smooth, [0, 0.2, 0.8, 1], [0.85, 0.45, 0.45, 0.95]);
  const portalScale = useTransform(smooth, [0.75, 1], [0.35, 12]);
  const portalOpacity = useTransform(smooth, [0.72, 0.84, 0.96], [0, 0.9, 0]);
  const hintOpacity = useTransform(smooth, [0, 0.08, 0.18], [1, 1, 0]);
  const progressWidth = useTransform(smooth, [0, 1], ["0%", "100%"]);

  const currentPhase = PHASES.find((p) => p.id === activePhase) ?? PHASES[0];

  return (
    <div ref={containerRef} className="relative h-[320vh]" id="focus">
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#050505] [perspective:1200px]">
        <motion.div
          style={{ opacity: vignetteOpacity }}
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#050505_70%)]"
        />

        <div className="pointer-events-none absolute inset-0 flex items-center justify-center [transform-style:preserve-3d]">
          {Array.from({ length: RING_COUNT }, (_, i) => (
            <TunnelRing key={i} index={i} scrollYProgress={smooth} pulse={ringPulse} />
          ))}
        </div>

        {PHASES.map((phase) => (
          <PhaseWord
            key={phase.id}
            phase={phase}
            scrollYProgress={smooth}
            isActive={activePhase === phase.id}
            isSelected={selectedPhase === phase.id}
            onClick={() => goToPhase(phase.id)}
          />
        ))}

        {/* Orbit zone — nodes stay above bottom controls */}
        <div className="pointer-events-none absolute inset-x-0 top-[10%] bottom-[168px] sm:bottom-[188px]">
          <OrbitFieldSvg active={activePhase === currentPhase.id} />

          {currentPhase.nodes.map((node, i) => {
            const pos = NODE_POSITIONS[i];
            if (!pos) return null;
            return (
              <OrbitNode
                key={`${activePhase}-${node.id}`}
                nodeId={node.id}
                label={node.label}
                hint={node.hint}
                x={pos.x}
                y={pos.y}
                float={pos.float}
                active={activePhase === currentPhase.id}
                expanded={expandedNode === node.id}
                onClick={() => setExpandedNode((prev) => (prev === node.id ? null : node.id))}
              />
            );
          })}
        </div>

        <motion.div
          style={{ scale: portalScale, opacity: portalOpacity }}
          className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_100px_50px_rgba(255,255,255,0.25)] sm:h-32 sm:w-32"
        />

        <div className="pointer-events-none absolute inset-x-0 top-8 flex justify-center px-6 sm:top-10">
          <motion.p
            style={{ opacity: hintOpacity }}
            className="text-[10px] uppercase tracking-[0.45em] text-zinc-600"
          >
            ( Interactive sequence )
          </motion.p>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-50 flex flex-col items-center gap-4 px-6 pb-8 pt-6 sm:gap-5 sm:pb-10">
          <div className="pointer-events-auto w-full max-w-xl bg-gradient-to-t from-[#050505] via-[#050505]/90 to-transparent pt-4">
            <PhaseTabs
              activePhase={activePhase}
              selectedPhase={selectedPhase}
              onSelect={goToPhase}
              onNext={() => {
                const idx = PHASES.findIndex((p) => p.id === activePhase);
                goToPhase(PHASES[(idx + 1) % PHASES.length].id);
              }}
            />
          </div>
          <motion.p style={{ opacity: hintOpacity }} className="text-center text-[10px] text-zinc-600">
            Click tabs · nodes · or center orb — keys 1 2 3
          </motion.p>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-zinc-900">
          <motion.div style={{ width: progressWidth }} className="h-full bg-white/40" />
        </div>
      </div>

      <SkipControl onSkip={skip} visible={showSkip} />
    </div>
  );
}
