"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type NothinLoaderProps = {
  onComplete: () => void;
};

export function NothinLoader({ onComplete }: NothinLoaderProps) {
  const [count, setCount] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    let frame = 0;
    const start = performance.now();
    const duration = 2400;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      setCount(Math.round(progress * 100));

      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => setExiting(true), 250);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  const finish = () => {
    setExiting(true);
  };

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {!exiting && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          onClick={finish}
          className="fixed inset-0 z-[200] flex cursor-pointer flex-col items-center justify-end bg-black pb-10 sm:pb-12"
          role="status"
          aria-live="polite"
          aria-label={`Loading ${count} percent. Click to skip.`}
        >
          <motion.span
            key={count}
            initial={{ opacity: 0.6, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-mono text-sm tabular-nums tracking-[0.35em] text-white sm:text-base"
          >
            {String(count).padStart(3, "0")}
          </motion.span>
          <p className="mt-4 text-[10px] uppercase tracking-[0.4em] text-zinc-600">
            Click to enter
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
