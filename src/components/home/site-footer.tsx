"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp, ExternalLink, FolderGit2, Mail } from "lucide-react";
import Link from "next/link";
import { navSections, siteConfig } from "@/lib/data";
import { nap, napAddressLine } from "@/lib/nap";
import { marketingNav } from "@/lib/routes";
import { floatingUiRight, siteContainer } from "@/lib/responsive";

export function SiteFooter() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <footer className="border-t border-zinc-900 bg-[#050505]" role="contentinfo">
        <div className={`${siteContainer} py-14 sm:py-16`}>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div className="lg:col-span-2">
              <p className="font-display text-3xl uppercase tracking-tight text-white">
                {siteConfig.name}
              </p>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-500">
                {siteConfig.tagline}
              </p>
              <div className="mt-6 flex gap-3">
                <a
                  href={`mailto:${siteConfig.email}`}
                  aria-label="Email Resflow"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-800 bg-zinc-950 text-zinc-500 transition-colors hover:border-zinc-600 hover:text-white"
                >
                  <Mail size={16} />
                </a>
                <a
                  href={siteConfig.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer me"
                  aria-label="Resflow on LinkedIn"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-800 bg-zinc-950 text-zinc-500 transition-colors hover:border-zinc-600 hover:text-white"
                >
                  <ExternalLink size={16} />
                </a>
                <a
                  href={siteConfig.social.github}
                  target="_blank"
                  rel="noopener noreferrer me"
                  aria-label="Resflow on GitHub"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-800 bg-zinc-950 text-zinc-500 transition-colors hover:border-zinc-600 hover:text-white"
                >
                  <FolderGit2 size={16} />
                </a>
              </div>
            </div>

            <nav aria-label="Footer navigation">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-300">
                Navigate
              </p>
              <ul className="mt-4 space-y-2">
                <li>
                  <Link href="/" className="text-sm text-zinc-500 transition-colors hover:text-white">
                    Home
                  </Link>
                </li>
                {marketingNav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-zinc-500 transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                {navSections
                  .filter((item) => item.id === "model-3d" || item.id === "skills")
                  .map((item) => (
                    <li key={item.id}>
                      <a
                        href={`/#${item.id}`}
                        className="text-sm text-zinc-500 transition-colors hover:text-white"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
              </ul>
            </nav>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-300">
                Contact
              </p>
              <ul className="mt-4 space-y-2 text-sm text-zinc-500">
                <li className="text-zinc-300">{nap.name}</li>
                <li>{napAddressLine()}</li>
                {nap.telephone ? (
                  <li>
                    <a href={`tel:${nap.telephone.replace(/\s/g, "")}`} className="hover:text-white">
                      {nap.telephone}
                    </a>
                  </li>
                ) : null}
                <li>
                  <a href={`mailto:${nap.email}`} className="hover:text-white">
                    {nap.email}
                  </a>
                </li>
                <li className="text-zinc-400">
                  {siteConfig.available ? "Available for work" : "Currently booked"}
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-2 border-t border-zinc-900 pt-8 text-xs text-zinc-600 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} {siteConfig.name}. Web design & development studio.
            </p>
            <p className="flex flex-wrap gap-3">
              <Link href="/privacy" className="hover:text-zinc-400">
                Privacy
              </Link>
              <span>Next.js · Wix Studio · Velo · SEO</span>
            </p>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className={`fixed bottom-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-[#f0ebe3] text-zinc-950 shadow-lg transition-transform hover:scale-105 ${floatingUiRight}`}
          >
            <ArrowUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
