"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";

const shapes = [
  {
    className:
      "h-16 w-16 rounded-full bg-gradient-to-br from-zinc-400/30 to-zinc-800/10 shadow-[0_0_40px_rgba(255,255,255,0.06)] sm:h-24 sm:w-24",
    x: "12%",
    y: "18%",
    z: 80,
    drift: -40,
    rotate: 20,
  },
  {
    className:
      "h-20 w-14 rotate-12 rounded-2xl border border-zinc-600/40 bg-zinc-900/40 backdrop-blur-sm sm:h-28 sm:w-20",
    x: "78%",
    y: "22%",
    z: 120,
    drift: 30,
    rotate: -15,
  },
  {
    className:
      "h-14 w-14 rotate-45 rounded-xl bg-gradient-to-br from-zinc-300/20 to-transparent sm:h-20 sm:w-20",
    x: "68%",
    y: "62%",
    z: 60,
    drift: -20,
    rotate: 45,
  },
  {
    className:
      "h-12 w-20 rounded-full border border-zinc-700/50 bg-zinc-950/60 sm:h-16 sm:w-28",
    x: "22%",
    y: "68%",
    z: 100,
    drift: 25,
    rotate: -8,
  },
];

export function FloatingShapes({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden [perspective:1000px]">
      {shapes.map((shape, i) => (
        <Shape key={i} shape={shape} scrollYProgress={scrollYProgress} index={i} />
      ))}
    </div>
  );
}

function Shape({
  shape,
  scrollYProgress,
  index,
}: {
  shape: (typeof shapes)[0];
  scrollYProgress: MotionValue<number>;
  index: number;
}) {
  const y = useTransform(scrollYProgress, [0, 1], [shape.drift, -shape.drift]);
  const rotate = useTransform(scrollYProgress, [0, 1], [shape.rotate, shape.rotate + 120]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.9 + index * 0.05, 1.1, 0.95]);

  return (
    <motion.div
      style={{
        left: shape.x,
        top: shape.y,
        y,
        rotate,
        scale,
        transform: `translateZ(${shape.z}px)`,
        transformStyle: "preserve-3d",
      }}
      className={`absolute ${shape.className}`}
    >
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4 + index, repeat: Infinity, ease: "easeInOut" }}
        className="h-full w-full"
      />
    </motion.div>
  );
}
