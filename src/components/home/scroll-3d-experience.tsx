"use client";

import { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

const panels = [
  {
    title: "Design",
    desc: "Interfaces that feel intentional",
    accent: "from-violet-500/20 to-transparent",
  },
  {
    title: "Develop",
    desc: "Full-stack products that scale",
    accent: "from-blue-500/20 to-transparent",
  },
  {
    title: "Animate",
    desc: "Motion that guides every interaction",
    accent: "from-emerald-500/20 to-transparent",
  },
  {
    title: "Deploy",
    desc: "Ship fast, ship polished",
    accent: "from-amber-500/20 to-transparent",
  },
];

function Panel3D({ panel, index }: { panel: (typeof panels)[0]; index: number }) {
  const angle = index * 90;
  const transform = useMotionTemplate`rotateY(${angle}deg) translateZ(42vmin)`;

  return (
    <motion.div
      style={{ transform, transformStyle: "preserve-3d", backfaceVisibility: "hidden" }}
      className="absolute left-1/2 top-1/2 flex h-[52vmin] w-[38vmin] -translate-x-1/2 -translate-y-1/2 items-end rounded-3xl border border-zinc-700/60 bg-zinc-950/90 p-8 shadow-2xl shadow-black/60 backdrop-blur-md"
    >
      <div
        className={`pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br ${panel.accent}`}
      />
      <div className="relative">
        <p className="text-xs uppercase tracking-[0.35em] text-zinc-500">
          0{index + 1}
        </p>
        <h3 className="font-display mt-2 text-5xl uppercase leading-none text-white sm:text-6xl">
          {panel.title}
        </h3>
        <p className="mt-4 text-sm text-zinc-400">{panel.desc}</p>
      </div>
    </motion.div>
  );
}

export function Scroll3DExperience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 28 });
  const wheelRotate = useTransform(smooth, [0, 1], [0, -360]);
  const sceneRotateX = useTransform(smooth, [0, 0.5, 1], [22, 0, -14]);
  const sceneScale = useTransform(smooth, [0, 0.5, 1], [0.82, 1, 0.88]);
  const titleOpacity = useTransform(smooth, [0, 0.08, 0.15, 0.85, 0.95], [0, 1, 1, 1, 0]);
  const titleZ = useTransform(smooth, [0, 0.2], [-120, 0]);
  const titleTransform = useMotionTemplate`translateZ(${titleZ}px)`;

  return (
    <div ref={ref} className="relative h-[450vh]" id="experience-3d">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden [perspective:1500px]">
        <motion.div
          style={{
            rotateX: sceneRotateX,
            scale: sceneScale,
            transformStyle: "preserve-3d",
          }}
          className="relative flex h-full w-full items-center justify-center"
        >
          <motion.div
            style={{ opacity: titleOpacity, transform: titleTransform }}
            className="pointer-events-none absolute top-20 z-10 text-center"
          >
            <p className="text-xs uppercase tracking-[0.4em] text-zinc-600">
              Scroll to rotate
            </p>
            <h2 className="font-display mt-3 text-[clamp(2rem,8vw,4rem)] uppercase text-white">
              3D Process
            </h2>
          </motion.div>

          <motion.div
            style={{ rotateY: wheelRotate, transformStyle: "preserve-3d" }}
            className="relative flex h-[52vmin] w-[38vmin] items-center justify-center"
          >
            {panels.map((panel, i) => (
              <Panel3D key={panel.title} panel={panel} index={i} />
            ))}
          </motion.div>

          <div
            className="pointer-events-none absolute h-[85vmin] w-[85vmin] rounded-full border border-zinc-800/40"
            style={{ transform: "rotateX(90deg) translateZ(-60px)" }}
          />
        </motion.div>

        <motion.div
          style={{ scaleX: smooth }}
          className="absolute bottom-8 left-6 right-6 h-px origin-left bg-zinc-700 sm:left-12 sm:right-12"
        />
      </div>
    </div>
  );
}
