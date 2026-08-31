"use client";

import { type ReactNode, useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import {
  defaultTransition,
  revealVariants,
  scrollTransition,
  type ScrollRevealVariant,
  viewportOnce,
} from "@/lib/motion";

type ScrollRevealProps = {
  children: ReactNode;
  variant?: ScrollRevealVariant;
  delay?: number;
  className?: string;
  as?: keyof typeof motion;
};

export function ScrollReveal({
  children,
  variant = "blurUp",
  delay = 0,
  className,
  as = "div",
}: ScrollRevealProps) {
  const Component = motion[as] as typeof motion.div;
  const variants: Variants = revealVariants[variant];

  return (
    <Component
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      transition={{ ...scrollTransition, delay }}
      className={className}
    >
      {children}
    </Component>
  );
}

type ScrollSectionProps = {
  children: ReactNode;
  className?: string;
  id?: string;
  parallax?: number;
};

export function ScrollSection({
  children,
  className,
  id,
  parallax = 0,
}: ScrollSectionProps) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [parallax, -parallax]);
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0.4, 1, 1, 0.4]);
  const smoothY = useSpring(y, { stiffness: 90, damping: 22 });

  return (
    <section ref={ref} id={id} className={className}>
      <motion.div style={{ y: parallax ? smoothY : 0, opacity: parallax ? opacity : 1 }}>
        {children}
      </motion.div>
    </section>
  );
}

type ScrollStaggerProps = {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
};

export function ScrollStagger({
  children,
  className,
  stagger = 0.1,
  delay = 0,
}: ScrollStaggerProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: stagger, delayChildren: delay },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ScrollLine({ className }: { className?: string }) {
  return (
    <motion.div
      initial={{ scaleX: 0, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={viewportOnce}
      transition={{ ...defaultTransition, duration: 1 }}
      className={`h-px origin-left bg-gradient-to-r from-transparent via-zinc-700 to-transparent ${className ?? ""}`}
    />
  );
}

type ParallaxLayerProps = {
  children: ReactNode;
  className?: string;
  speed?: number;
};

export function ParallaxLayer({ children, className, speed = 0.35 }: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [speed * 120, -speed * 120]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}
