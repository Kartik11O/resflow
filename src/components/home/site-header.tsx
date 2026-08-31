"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { siteConfig, navSections } from "@/lib/data";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors ${
        scrolled ? "border-zinc-800/80 bg-[#0a0a0a]/90 backdrop-blur-md" : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#hero" className="font-display text-lg uppercase tracking-wide text-white">
          {siteConfig.name}
        </a>
        <nav className="hidden items-center gap-6 sm:flex" aria-label="Main">
          {navSections.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="text-xs uppercase tracking-[0.2em] text-zinc-500 transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className="rounded-full border border-zinc-700 px-4 py-2 text-xs uppercase tracking-[0.2em] text-zinc-300 transition-colors hover:border-zinc-500 hover:text-white"
        >
          Contact
        </a>
      </div>
    </motion.header>
  );
}
