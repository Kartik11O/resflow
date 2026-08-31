"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValueEvent,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { skills, skillMeta } from "@/lib/data";
import { useAdaptiveScroll } from "@/hooks/use-adaptive-scroll";
import { usePerformance } from "@/components/providers/performance-provider";
import { SkillsStatic } from "@/components/home/skills-static";
import { ProcessViewToggle } from "@/components/home/process-view-toggle";
import { siteContainer, sectionNavClearance } from "@/lib/responsive";

const SLICE = 1 / 3;
const MAX_VISIBLE_SKILLS = 6;
const groups = [
  {
    key: "frontend" as const,
    title: "Frontend Tools",
    items: skills.frontend,
    num: "01",
    desc: "Fast, accessible interfaces.",
  },
  {
    key: "backend" as const,
    title: "Backend Tools",
    items: skills.backend,
    num: "02",
    desc: "APIs and data that scale.",
  },
  {
    key: "ui" as const,
    title: "UI Libraries",
    items: skills.ui,
    num: "03",
    desc: "Motion, styling, and polish.",
  },
];

function panelRange(index: number) {
  const start = index * SLICE;
  const holdStart = start + SLICE * 0.1;
  const holdEnd = start + SLICE * 0.85;
  const end = start + SLICE;
  return { start, holdStart, holdEnd, end };
}

function PerspectiveGrid({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
  const rotateX = useTransform(scrollYProgress, [0, 1], [68, 58]);
  const y = useTransform(scrollYProgress, [0, 1], ["20%", "5%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 0.22, 0.22, 0]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden [perspective:900px]">
      <motion.div
        style={{
          rotateX,
          y,
          opacity,
          transformStyle: "preserve-3d",
        }}
        className="absolute left-1/2 top-[55%] h-[min(100vh,900px)] w-full max-w-[80rem] -translate-x-1/2 -translate-y-1/2 origin-top"
      >
        <div
          className="h-full w-full"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)
            `,
            backgroundSize: "64px 64px",
            maskImage: "radial-gradient(ellipse 70% 60% at 50% 40%, black 20%, transparent 75%)",
          }}
        />
      </motion.div>
    </div>
  );
}

function OrbitRing({
  scrollYProgress,
  size,
  rotateFrom,
  rotateTo,
  tilt,
  opacity = 0.35,
}: {
  scrollYProgress: MotionValue<number>;
  size: number;
  rotateFrom: number;
  rotateTo: number;
  tilt: number;
  opacity?: number;
}) {
  const rotate = useTransform(scrollYProgress, [0, 1], [rotateFrom, rotateTo]);

  return (
    <motion.div
      style={{
        rotate,
        width: size,
        height: size,
        rotateX: tilt,
        transformStyle: "preserve-3d",
      }}
      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-zinc-700/50"
    >
      <div
        style={{ opacity }}
        className="absolute inset-0 rounded-full border border-dashed border-zinc-600/40"
      />
    </motion.div>
  );
}

function FloatingOrb({
  scrollYProgress,
  x,
  y,
  size,
  z,
  drift,
}: {
  scrollYProgress: MotionValue<number>;
  x: string;
  y: string;
  size: number;
  z: number;
  drift: number;
}) {
  const translateY = useTransform(scrollYProgress, [0, 1], [0, drift]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.15, 1]);

  return (
    <motion.div
      style={{
        left: x,
        top: y,
        width: size,
        height: size,
        translateY,
        scale,
        transform: `translateZ(${z}px)`,
        transformStyle: "preserve-3d",
      }}
      className="absolute rounded-full bg-gradient-to-br from-zinc-700/30 to-zinc-900/10 blur-[1px] shadow-[0_0_40px_rgba(255,255,255,0.03)]"
    />
  );
}

function SkillsScene3D({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
  const rotateY = useTransform(scrollYProgress, [0, 1], [-28, 28]);
  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [18, 0, -18]);
  const cubeSpin = useTransform(scrollYProgress, [0, 1], [0, 180]);

  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden [perspective:1400px]">
      <OrbitRing scrollYProgress={scrollYProgress} size={420} rotateFrom={0} rotateTo={120} tilt={72} />
      <OrbitRing scrollYProgress={scrollYProgress} size={520} rotateFrom={40} rotateTo={-80} tilt={68} opacity={0.2} />
      <OrbitRing scrollYProgress={scrollYProgress} size={300} rotateFrom={-30} rotateTo={200} tilt={75} opacity={0.25} />

      <FloatingOrb scrollYProgress={scrollYProgress} x="18%" y="22%" size={12} z={80} drift={-30} />
      <FloatingOrb scrollYProgress={scrollYProgress} x="78%" y="30%" size={8} z={120} drift={20} />
      <FloatingOrb scrollYProgress={scrollYProgress} x="65%" y="68%" size={16} z={60} drift={-15} />
      <FloatingOrb scrollYProgress={scrollYProgress} x="25%" y="72%" size={10} z={100} drift={25} />

      <motion.div
        style={{ rotateY, rotateX, transformStyle: "preserve-3d" }}
        className="relative h-52 w-52 sm:h-72 sm:w-72"
      >
        <motion.div
          style={{ rotateY: cubeSpin, transformStyle: "preserve-3d" }}
          className="absolute inset-0"
        >
          {[
            { transform: "translateZ(70px)", opacity: 0.7 },
            { transform: "rotateY(90deg) translateZ(70px)", opacity: 0.45 },
            { transform: "rotateY(180deg) translateZ(70px)", opacity: 0.45 },
            { transform: "rotateY(-90deg) translateZ(70px)", opacity: 0.45 },
            { transform: "rotateX(90deg) translateZ(70px)", opacity: 0.3 },
            { transform: "rotateX(-90deg) translateZ(70px)", opacity: 0.3 },
          ].map((face, i) => (
            <div
              key={i}
              style={{ transform: face.transform, opacity: face.opacity }}
              className="absolute inset-6 rounded-2xl border border-zinc-700/50 bg-zinc-900/25 backdrop-blur-[2px]"
            />
          ))}
          <div
            style={{ transform: "translateZ(0)" }}
            className="absolute inset-10 rounded-xl border border-zinc-600/30 bg-zinc-950/40"
          />
        </motion.div>
      </motion.div>
    </div>
  );
}

function Title3D({ simple }: { simple?: boolean }) {
  if (simple) {
    return (
      <h2 className="font-display text-5xl uppercase leading-none text-white sm:text-6xl lg:text-7xl">
        Skills & Tools
      </h2>
    );
  }

  return (
    <div className="relative [transform-style:preserve-3d]">
      <span
        aria-hidden
        className="font-display pointer-events-none absolute inset-0 translate-x-[3px] translate-y-[3px] text-5xl uppercase leading-none text-zinc-900 sm:text-6xl lg:text-7xl"
        style={{ transform: "translateZ(-16px)" }}
      >
        Skills & Tools
      </span>
      <span
        aria-hidden
        className="font-display pointer-events-none absolute inset-0 translate-x-[1.5px] translate-y-[1.5px] text-5xl uppercase leading-none text-zinc-800 sm:text-6xl lg:text-7xl"
        style={{ transform: "translateZ(-8px)" }}
      >
        Skills & Tools
      </span>
      <h2
        className="font-display relative text-5xl uppercase leading-none text-white sm:text-6xl lg:text-7xl"
        style={{ transform: "translateZ(0)" }}
      >
        Skills & Tools
      </h2>
    </div>
  );
}

function CardStackLayer({
  layer,
  scrollYProgress,
  holdStart,
  holdEnd,
}: {
  layer: number;
  scrollYProgress: MotionValue<number>;
  holdStart: number;
  holdEnd: number;
}) {
  const baseZ = -55 - layer * 45;
  const baseRotate = -5 - layer * 4;
  const z = useTransform(scrollYProgress, [holdStart, holdEnd], [baseZ - 20, baseZ + 10]);
  const rotateY = useTransform(scrollYProgress, [holdStart, holdEnd], [baseRotate - 6, baseRotate + 4]);
  const rotateX = useTransform(scrollYProgress, [holdStart, holdEnd], [4 + layer, -2]);
  const opacity = 0.12 + layer * 0.06;
  const transform = useMotionTemplate`translateZ(${z}px) rotateY(${rotateY}deg) rotateX(${rotateX}deg)`;

  return (
    <motion.div
      style={{ transform, opacity }}
      className="absolute inset-0 rounded-2xl border border-zinc-800/60 bg-zinc-950/80 shadow-2xl shadow-black/40"
    />
  );
}

function SkillCardDeck({
  group,
  scrollYProgress,
  holdStart,
  holdEnd,
  panelRotateY,
}: {
  group: (typeof groups)[0];
  scrollYProgress: MotionValue<number>;
  holdStart: number;
  holdEnd: number;
  panelRotateY: MotionValue<number>;
}) {
  const cardRotateX = useTransform(scrollYProgress, [holdStart, holdEnd], [8, -4]);
  const cardZ = useTransform(scrollYProgress, [holdStart, holdEnd], [-10, 40]);
  const cardTransform = useMotionTemplate`rotateY(${panelRotateY}deg) rotateX(${cardRotateX}deg) translateZ(${cardZ}px)`;
  const innerZ = useTransform(scrollYProgress, [holdStart, holdEnd], [20, 35]);

  const visibleItems = group.items.slice(0, MAX_VISIBLE_SKILLS);
  const hiddenCount = group.items.length - visibleItems.length;

  return (
    <div className="relative h-full min-h-[280px] [perspective:1400px] [transform-style:preserve-3d] sm:min-h-[300px]">
      {[2, 1, 0].map((layer) => (
        <CardStackLayer
          key={layer}
          layer={layer}
          scrollYProgress={scrollYProgress}
          holdStart={holdStart}
          holdEnd={holdEnd}
        />
      ))}

      <motion.div
        style={{ transform: cardTransform, transformStyle: "preserve-3d" }}
        className="relative rounded-2xl border border-zinc-700/60 bg-zinc-950/70 p-5 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)] backdrop-blur-md sm:p-6"
      >
        <motion.div
          style={{ translateZ: innerZ }}
          className="absolute -right-3 -top-3 rounded-lg border border-zinc-700/50 bg-zinc-900 px-3 py-1.5 text-[10px] uppercase tracking-[0.25em] text-zinc-500"
        >
          Stack {group.num}
        </motion.div>

        <motion.div
          style={{ translateZ: 24, transformStyle: "preserve-3d" }}
          className="mb-4 hidden h-px w-full bg-gradient-to-r from-transparent via-zinc-700/50 to-transparent sm:block"
        />

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {visibleItems.map((item, i) => (
            <SkillTag
              key={item}
              item={item}
              scrollYProgress={scrollYProgress}
              holdStart={holdStart}
              holdEnd={holdEnd}
              tagIndex={i}
            />
          ))}
          {hiddenCount > 0 && (
            <motion.div
              style={{ translateZ: 16 }}
              className="flex items-center justify-center rounded-xl border border-dashed border-zinc-800 bg-zinc-950/50 px-4 py-3 text-sm text-zinc-500 sm:col-span-2"
            >
              +{hiddenCount} more
            </motion.div>
          )}
        </div>

        <motion.div
          style={{ translateZ: 8 }}
          className="pointer-events-none absolute -inset-px rounded-2xl border border-white/[0.04]"
        />
      </motion.div>
    </div>
  );
}

function IconOrbit({
  scrollYProgress,
  holdStart,
  holdEnd,
}: {
  scrollYProgress: MotionValue<number>;
  holdStart: number;
  holdEnd: number;
}) {
  const rotate = useTransform(scrollYProgress, [holdStart, holdEnd], [0, 360]);

  return (
    <motion.div
      style={{ rotate, transformStyle: "preserve-3d" }}
      className="pointer-events-none absolute -inset-4 rounded-full border border-dashed border-zinc-700/40"
    >
      <div
        style={{ transform: "translateZ(20px) translateX(28px) translateY(-28px)" }}
        className="absolute left-1/2 top-1/2 h-2 w-2 rounded-full bg-zinc-500/60 shadow-[0_0_12px_rgba(255,255,255,0.2)]"
      />
    </motion.div>
  );
}

function ScrollHint({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
  const label = useTransform(scrollYProgress, (v) => {
    if (v < SLICE) return "Reading: Frontend Tools";
    if (v < SLICE * 2) return "Reading: Backend Tools";
    return "Reading: UI Libraries";
  });
  const pct = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const barWidth = useTransform(pct, (p) => `${p}%`);
  const [labelText, setLabelText] = useState("Reading: Frontend Tools");
  useMotionValueEvent(label, "change", setLabelText);

  return (
    <div className="absolute bottom-20 left-6 right-6 sm:bottom-24 sm:left-0 sm:right-0 [perspective:600px]">
      <p className="mb-2 text-center text-[10px] uppercase tracking-[0.35em] text-zinc-600">
        {labelText}
      </p>
      <div className="mx-auto h-1.5 max-w-xs overflow-hidden rounded-full bg-zinc-900 shadow-inner shadow-black/50">
        <motion.div
          style={{ width: barWidth, transform: "translateZ(4px)" }}
          className="h-full rounded-full bg-gradient-to-r from-zinc-700 to-zinc-400"
        />
      </div>
      <p className="mt-2 text-center text-[10px] text-zinc-700">Scroll slowly to read each stack</p>
    </div>
  );
}

export function Skills3D({
  onSwitchToNormal,
}: {
  onSwitchToNormal: () => void;
}) {
  const { enableScrollPin } = usePerformance();

  if (!enableScrollPin) {
    return <SkillsStatic />;
  }

  return <SkillsScrollPinDesktop onSwitchToNormal={onSwitchToNormal} />;
}

export function SkillsScrollPin() {
  return <Skills3D onSwitchToNormal={() => {}} />;
}

export default Skills3D;

function SkillsScrollPinDesktop({
  onSwitchToNormal,
}: {
  onSwitchToNormal: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const smooth = useAdaptiveScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const { sectionHeights, isLowEnd, enableHeavyFx } = usePerformance();

  return (
    <div
      ref={ref}
      className="relative border-t border-zinc-900"
      id="skills"
      style={{ height: sectionHeights.skills }}
    >
      <div className="sticky top-0 flex h-screen flex-col overflow-hidden bg-[#0a0a0a] [perspective:1600px]">
        {enableHeavyFx && <PerspectiveGrid scrollYProgress={smooth} />}
        {enableHeavyFx && <SkillsScene3D scrollYProgress={smooth} />}

        <div className={`relative z-10 ${siteContainer} pt-12 sm:pt-14`}>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div style={{ transformStyle: "preserve-3d" }}>
              <p className="text-xs font-medium uppercase tracking-[0.35em] text-zinc-600">Expertise</p>
              <div className="mt-2">
                <Title3D simple={isLowEnd} />
              </div>
            </div>
            <div className="flex flex-col items-start gap-4 sm:items-end">
              <ProcessViewToggle
                mode="3d"
                threeDLabel="3D stacks"
                ariaLabel="Skills section view"
                onChange={(mode) => mode === "normal" && onSwitchToNormal()}
              />
              <p className="max-w-xs text-sm text-zinc-500">
                {isLowEnd ? "Three stacks — scroll to explore." : "Three stacks — scroll or use Skip above."}
              </p>
            </div>
          </div>
        </div>

        <div className={`relative z-10 mt-6 flex flex-1 w-full ${siteContainer} pb-28 sm:mt-8 ${sectionNavClearance}`}>
          <div className="pointer-events-none absolute inset-0 flex items-center justify-end opacity-[0.035] sm:pr-4">
            <BgNumber scrollYProgress={smooth} />
          </div>

          {groups.map((group, i) => (
            <SkillPanel key={group.title} group={group} index={i} scrollYProgress={smooth} />
          ))}

          <ScrollHint scrollYProgress={smooth} />

          <div className="absolute bottom-6 left-6 right-6 flex items-center gap-4 sm:bottom-8">
            <motion.div style={{ scaleX: smooth }} className="h-px flex-1 origin-left bg-zinc-800" />
            <ProgressSteps scrollYProgress={smooth} />
          </div>
        </div>
      </div>
    </div>
  );
}

function ProgressSteps({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
  const labels = ["Frontend", "Backend", "UI"];

  return (
    <div className="hidden gap-4 text-[10px] uppercase tracking-[0.2em] sm:flex">
      {labels.map((label, i) => (
        <StepDot key={label} index={i} label={label} scrollYProgress={scrollYProgress} />
      ))}
    </div>
  );
}

function StepDot({
  index,
  label,
  scrollYProgress,
}: {
  index: number;
  label: string;
  scrollYProgress: MotionValue<number>;
}) {
  const { start, holdStart, holdEnd, end } = panelRange(index);
  const opacity = useTransform(scrollYProgress, [start, holdStart, holdEnd, end], [0.35, 1, 1, 0.35]);
  const scale = useTransform(scrollYProgress, [start, holdStart, holdEnd, end], [0.9, 1.1, 1.1, 0.9]);
  const z = useTransform(scrollYProgress, [start, holdStart, holdEnd, end], [0, 12, 12, 0]);
  const stepTransform = useMotionTemplate`translateZ(${z}px)`;

  return (
    <motion.span style={{ opacity, scale, transform: stepTransform }} className="text-zinc-400">
      {label}
    </motion.span>
  );
}

function BgNumber({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
  const n0 = useTransform(scrollYProgress, [0, SLICE], [1, 0]);
  const n1 = useTransform(scrollYProgress, [SLICE * 0.5, SLICE, SLICE * 2], [0, 1, 0]);
  const n2 = useTransform(scrollYProgress, [SLICE * 1.5, SLICE * 2, 1], [0, 1, 1]);
  const rotateY = useTransform(scrollYProgress, [0, 1], [-8, 8]);

  return (
    <motion.div
      style={{ rotateY, transformStyle: "preserve-3d" }}
      className="relative font-display text-[clamp(6rem,12vw,11rem)] leading-none text-white 2xl:text-[10rem]"
    >
      <motion.span style={{ opacity: n0, transform: "translateZ(-40px)" }} className="absolute inset-0 flex items-center justify-end">
        01
      </motion.span>
      <motion.span style={{ opacity: n1, transform: "translateZ(0px)" }} className="absolute inset-0 flex items-center justify-end">
        02
      </motion.span>
      <motion.span style={{ opacity: n2, transform: "translateZ(40px)" }} className="absolute inset-0 flex items-center justify-end">
        03
      </motion.span>
      <span className="invisible">01</span>
    </motion.div>
  );
}

function SkillTag({
  item,
  scrollYProgress,
  holdStart,
  holdEnd,
  tagIndex,
}: {
  item: string;
  scrollYProgress: MotionValue<number>;
  holdStart: number;
  holdEnd: number;
  tagIndex: number;
}) {
  const tagStart = holdStart + tagIndex * 0.008;
  const tagEnd = Math.min(holdStart + 0.15, holdEnd);
  const opacity = useTransform(scrollYProgress, [tagStart, tagEnd], [0, 1]);
  const z = 8 + (tagIndex % 4) * 4;
  const rotateX = useTransform(scrollYProgress, [holdStart, holdEnd], [3, -2]);

  return (
    <motion.div
      style={{
        opacity,
        rotateX,
        transform: `translateZ(${z}px)`,
        transformStyle: "preserve-3d",
      }}
      whileHover={{ scale: 1.05, rotateX: -6, rotateY: 6, z: 28 }}
      className="flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-950/90 px-4 py-3 shadow-md shadow-black/30 sm:px-5 sm:py-3.5"
    >
      <span
        style={{ transform: "translateZ(6px)" }}
        className="h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-500 shadow-[0_0_8px_rgba(255,255,255,0.15)]"
      />
      <span className="text-sm text-zinc-400 sm:text-base">{item}</span>
    </motion.div>
  );
}

function SkillPanel({
  group,
  index,
  scrollYProgress,
}: {
  group: (typeof groups)[0];
  index: number;
  scrollYProgress: MotionValue<number>;
}) {
  const { start, holdStart, holdEnd, end } = panelRange(index);
  const meta = skillMeta[group.key];

  const opacity = useTransform(scrollYProgress, [start, holdStart, holdEnd, end], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [start, holdStart, holdEnd, end], [50, 0, 0, -50]);
  const panelRotateY = useTransform(scrollYProgress, [start, holdStart, holdEnd, end], [-14, 0, 0, 14]);
  const panelRotateX = useTransform(scrollYProgress, [start, holdStart, holdEnd, end], [10, 0, 0, -10]);
  const panelZ = useTransform(scrollYProgress, [start, holdStart, holdEnd, end], [-80, 0, 0, -80]);
  const transform = useMotionTemplate`perspective(1400px) rotateY(${panelRotateY}deg) rotateX(${panelRotateX}deg) translateZ(${panelZ}px)`;

  const iconRotateY = useTransform(scrollYProgress, [holdStart, holdEnd], [-22, 22]);
  const iconZ = useTransform(scrollYProgress, [holdStart, holdEnd], [10, 50]);
  const iconTransform = useMotionTemplate`rotateY(${iconRotateY}deg) translateZ(${iconZ}px)`;

  const textZ = useTransform(scrollYProgress, [holdStart, holdEnd], [0, 20]);
  const descZ = useTransform(scrollYProgress, [holdStart, holdEnd], [0, 12]);
  const badgeZ = useTransform(scrollYProgress, [holdStart, holdEnd], [4, 18]);

  return (
    <motion.div style={{ opacity, y, transform }} className="absolute inset-0 flex items-center">
      <div className="grid w-full gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
        <div className="lg:col-span-5" style={{ transformStyle: "preserve-3d" }}>
          <div className="relative flex items-start gap-5">
            <div className="relative">
              <IconOrbit scrollYProgress={scrollYProgress} holdStart={holdStart} holdEnd={holdEnd} />
              <motion.span
                style={{ transform: iconTransform, transformStyle: "preserve-3d" }}
                className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-zinc-700/80 bg-gradient-to-br from-zinc-900 to-zinc-950 text-3xl shadow-[0_20px_40px_-10px_rgba(0,0,0,0.7)] sm:h-20 sm:w-20 sm:text-4xl"
              >
                {meta.icon}
              </motion.span>
            </div>
            <motion.div style={{ translateZ: textZ }}>
              <p className="text-xs uppercase tracking-[0.4em] text-zinc-600">{group.num}</p>
              <h3 className="font-display mt-2 text-[clamp(2.5rem,4vw,4.5rem)] uppercase leading-none text-white">
                {group.title}
              </h3>
            </motion.div>
          </div>
          <motion.p style={{ translateZ: descZ }} className="mt-6 max-w-md text-base leading-relaxed text-zinc-500">
            {group.desc}
          </motion.p>
          <motion.div
            style={{ translateZ: badgeZ }}
            className="mt-6 inline-flex rounded-full border border-zinc-700/80 bg-zinc-950 px-5 py-2.5 text-sm text-zinc-400 shadow-lg shadow-black/30"
          >
            {meta.highlight}
          </motion.div>
          <p className="mt-6 text-sm text-zinc-600">
            <span className="font-medium text-zinc-400">{group.items.length}</span> technologies
          </p>
        </div>

        <div className="lg:col-span-7" style={{ transformStyle: "preserve-3d" }}>
          <SkillCardDeck
            group={group}
            scrollYProgress={scrollYProgress}
            holdStart={holdStart}
            holdEnd={holdEnd}
            panelRotateY={panelRotateY}
          />
        </div>
      </div>
    </motion.div>
  );
}
