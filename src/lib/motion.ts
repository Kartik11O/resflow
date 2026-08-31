import type { Transition, Variants } from "framer-motion";

export const easeOut = [0.22, 1, 0.36, 1] as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 48 },
  visible: { opacity: 1, y: 0 },
};

export const fadeDown: Variants = {
  hidden: { opacity: 0, y: -40 },
  visible: { opacity: 1, y: 0 },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1 },
};

export const blurUp: Variants = {
  hidden: { opacity: 0, y: 56, filter: "blur(12px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
};

export const clipUp: Variants = {
  hidden: { opacity: 0, y: 80, clipPath: "inset(100% 0 0 0)" },
  visible: { opacity: 1, y: 0, clipPath: "inset(0% 0 0 0)" },
};

export const slideFromLeft: Variants = {
  hidden: { opacity: 0, x: -72 },
  visible: { opacity: 1, x: 0 },
};

export const slideFromRight: Variants = {
  hidden: { opacity: 0, x: 72 },
  visible: { opacity: 1, x: 0 },
};

export const rotateIn: Variants = {
  hidden: { opacity: 0, rotate: -4, y: 40 },
  visible: { opacity: 1, rotate: 0, y: 0 },
};

export const staggerContainer = (stagger = 0.08, delay = 0): Variants => ({
  hidden: {},
  visible: {
    transition: { staggerChildren: stagger, delayChildren: delay },
  },
});

export const defaultTransition: Transition = {
  duration: 0.7,
  ease: easeOut,
};

export const scrollTransition: Transition = {
  duration: 1.1,
  ease: easeOut,
};

/** Soft spring — scroll-linked motion lags slightly for a slower, cinematic feel */
export const scrollSpring = { stiffness: 55, damping: 26 };

export const viewportOnce = {
  once: true,
  margin: "-100px" as const,
};

export const viewportRepeat = {
  once: false,
  amount: 0.35 as const,
};

export type ScrollRevealVariant =
  | "fadeUp"
  | "fadeDown"
  | "fadeIn"
  | "scaleIn"
  | "blurUp"
  | "clipUp"
  | "slideFromLeft"
  | "slideFromRight"
  | "rotateIn";

export const revealVariants: Record<ScrollRevealVariant, Variants> = {
  fadeUp,
  fadeDown,
  fadeIn,
  scaleIn,
  blurUp,
  clipUp,
  slideFromLeft,
  slideFromRight,
  rotateIn,
};
