"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useMotionTemplate, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { siteConfig } from "@/lib/data";
import { AnimatedBackground } from "@/components/home/animated-background";
import { SplitTextReveal } from "@/components/home/split-text-reveal";
import { ResflowLogo } from "@/components/brand/resflow-logo";
import { SiteNavbar } from "@/components/nav/site-navbar";
import { siteContainer } from "@/lib/responsive";
import { usePerformance } from "@/components/providers/performance-provider";
import { defaultTransition, fadeUp, staggerContainer } from "@/lib/motion";

function HeroPhone() {
  const pills = ["Design", "Develop", "Wix"];

  return (
    <section className="relative flex min-h-0 flex-col px-6 pb-8 pt-14">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-20 top-32 h-56 w-56 rounded-full bg-[#f0ebe3]/[0.03] hero-glow-pulse" />
        <div className="absolute right-0 top-0 h-40 w-40 rounded-full border border-zinc-800/60" />
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="absolute left-6 top-0 h-32 w-px bg-gradient-to-b from-zinc-500/60 to-transparent" />
      </div>

      {/* Top bar */}
      <div className="relative z-30 flex items-center justify-between">
        <Link href="/" aria-label="Resflow home">
          <ResflowLogo variant="mark" height={32} />
        </Link>
        <SiteNavbar variant="hero" />
      </div>

      {/* Main content */}
      <div className="relative z-10 mt-12 flex flex-1 flex-col">
        {siteConfig.available && (
          <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-zinc-800 bg-zinc-950/80 px-3 py-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/40" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400/80" />
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-zinc-400">
              Open for projects
            </span>
          </div>
        )}

        <p className="text-[10px] uppercase tracking-[0.55em] text-zinc-600 hero-shimmer">
          Websites that flow
        </p>

        <div className="relative mt-4">
          <h1 className="font-display max-w-[12ch] text-[clamp(4rem,19vw,6rem)] uppercase leading-[0.8] tracking-tight text-[#f0ebe3]">
            {siteConfig.name}
          </h1>

          {/* Floating avatar */}
          <div className="absolute -right-2 top-1 h-[92px] w-[92px]">
            <div className="pointer-events-none absolute inset-0 rounded-full border border-dashed border-zinc-600/50 hero-ring-spin" />
            <div className="pointer-events-none absolute inset-2 rounded-full bg-[#f0ebe3]/10 blur-lg hero-glow-pulse" />
            <div className="hero-float absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl border border-zinc-600/80 bg-zinc-900 p-1 shadow-2xl shadow-black/50">
              <Image
                src={siteConfig.avatar}
                alt={siteConfig.name}
                width={80}
                height={80}
                className="rounded-[14px] object-cover grayscale"
                priority
              />
            </div>
          </div>
        </div>

        <p className="mt-10 max-w-[32ch] text-[15px] leading-relaxed text-zinc-400">
          {siteConfig.tagline}
        </p>

        <div className="mt-7 flex flex-wrap gap-2">
          {pills.map((pill) => (
            <span
              key={pill}
              className="rounded-full border border-zinc-800/90 bg-zinc-950/90 px-3.5 py-2 text-[10px] uppercase tracking-[0.22em] text-zinc-500"
            >
              {pill}
            </span>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-full bg-[#f0ebe3] px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-950 shadow-[0_8px_32px_rgba(240,235,227,0.12)] transition-transform active:scale-[0.98]"
          >
            View work
            <span aria-hidden className="text-zinc-600">→</span>
          </a>
          <a
            href="#contact"
            className="inline-flex rounded-full border border-zinc-700 px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-400 transition-colors active:border-zinc-500 active:text-white"
          >
            Contact
          </a>
        </div>
      </div>

      {/* Footer + scroll cue */}
      <div className="relative z-10 mt-auto border-t border-zinc-900/80 pt-5">
        <p className="text-[11px] text-zinc-600">
          {siteConfig.role}
          <span className="mx-2 text-zinc-800">·</span>
          {siteConfig.location}
        </p>

        <a
          href="#showcase"
          className="hero-scroll-cue mt-5 flex flex-col items-center gap-2 text-zinc-600"
        >
          <span className="text-[9px] uppercase tracking-[0.35em]">Scroll</span>
          <div className="h-7 w-px bg-gradient-to-b from-zinc-500 to-transparent" />
        </a>
      </div>
    </section>
  );
}

function HeroDesktop() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const contentY = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const contentScale = useTransform(scrollYProgress, [0, 1], [1, 0.88]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [0, 35]);
  const rotateY = useTransform(scrollYProgress, [0, 1], [0, -12]);
  const translateZ = useTransform(scrollYProgress, [0, 1], [0, -180]);
  const nameBlur = useTransform(scrollYProgress, [0, 0.6], ["blur(0px)", "blur(8px)"]);
  const contentTransform = useMotionTemplate`perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(${translateZ}px)`;

  const [firstName, ...rest] = siteConfig.name.split(" ");
  const lastName = rest.join(" ");

  return (
    <section
      ref={ref}
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-24 pb-16 [perspective:1200px]"
    >
      <AnimatedBackground />

      <motion.header
        style={{ opacity: contentOpacity }}
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="absolute inset-x-0 top-0 z-10"
      >
        <div className={`${siteContainer} flex items-center justify-between py-8`}>
          <Link href="/" aria-label="Resflow home">
            <ResflowLogo variant="mark" height={40} />
          </Link>
          <SiteNavbar variant="hero" />
        </div>
      </motion.header>

      <motion.div
        style={{ y: contentY, opacity: contentOpacity, scale: contentScale }}
        variants={staggerContainer(0.15, 0.1)}
        initial="hidden"
        animate="visible"
        className="relative z-10 flex w-full max-w-6xl flex-col items-center xl:max-w-7xl 2xl:max-w-[80rem]"
      >
        <motion.p
          variants={fadeUp}
          transition={{ ...defaultTransition, delay: 0.05 }}
          className="mb-8 max-w-md text-center text-[10px] uppercase tracking-[0.4em] text-zinc-600"
        >
          Websites that flow.
        </motion.p>

        <motion.div style={{ transform: contentTransform, transformStyle: "preserve-3d" }} className="flex w-full flex-col items-center">
        <motion.div
          variants={fadeUp}
          transition={defaultTransition}
          className="relative z-10 mb-[-2.5rem] sm:mb-[-3.5rem]"
        >
          <div className="relative mx-auto h-[132px] w-[132px]">
            <div className="pointer-events-none absolute inset-0 rounded-full border border-dashed border-zinc-700/40 hero-ring-spin" />
            <div className="pointer-events-none absolute inset-3 rounded-full bg-white/[0.04] blur-xl hero-glow-pulse" />
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="hero-float absolute left-1/2 top-1/2 overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 p-1 shadow-2xl shadow-black/50"
            >
              <Image
                src={siteConfig.avatar}
                alt={siteConfig.name}
                width={120}
                height={120}
                className="rounded-xl object-cover grayscale transition-all duration-500 hover:grayscale-0"
                priority
              />
            </motion.div>
          </div>
        </motion.div>

        <motion.h1
          style={{ filter: nameBlur, transformStyle: "preserve-3d" }}
          className="font-display hero-display-title text-center text-[clamp(4rem,8vw,11rem)] leading-[0.85] tracking-tight text-[#f0ebe3]"
        >
          <span className="block">
            <SplitTextReveal text={firstName} mode="letters" stagger={0.035} delay={0.2} startVisible />
          </span>
          {lastName && (
            <span className="block">
              <SplitTextReveal text={lastName} mode="letters" stagger={0.035} delay={0.45} startVisible />
            </span>
          )}
        </motion.h1>

        <motion.p
          variants={fadeUp}
          transition={{ ...defaultTransition, delay: 0.55 }}
          className="mt-10 max-w-xl text-center text-sm leading-relaxed text-zinc-400 sm:text-base"
        >
          {siteConfig.tagline}
        </motion.p>

        <motion.p
          variants={fadeUp}
          transition={{ ...defaultTransition, delay: 0.7 }}
          className="mt-3 text-center text-sm text-zinc-500"
        >
          {siteConfig.role} · {siteConfig.location}
          {siteConfig.available && " · Open for new projects"}
        </motion.p>
        </motion.div>
      </motion.div>

        <motion.div
          style={{ opacity: contentOpacity }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2"
        >
          <div className="hero-scroll-cue flex flex-col items-center gap-2 text-zinc-600">
            <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
            <div className="h-8 w-px bg-gradient-to-b from-zinc-600 to-transparent" />
          </div>
        </motion.div>
    </section>
  );
}

export function Hero() {
  const { isPhone } = usePerformance();
  return isPhone ? <HeroPhone /> : <HeroDesktop />;
}
