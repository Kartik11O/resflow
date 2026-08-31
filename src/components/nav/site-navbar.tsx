"use client";

import { useState } from "react";
import Link from "next/link";
import { marketingNav } from "@/lib/routes";

export function SiteNavbar({
  variant = "bar",
}: {
  variant?: "bar" | "hero";
}) {
  const [open, setOpen] = useState(false);
  const desktopLink =
    variant === "hero"
      ? "relative text-sm tracking-wide text-zinc-400 transition-colors hover:text-white after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-white after:transition-[width] hover:after:w-full"
      : "text-xs uppercase tracking-[0.2em] text-zinc-500 transition-colors hover:text-white";

  return (
    <nav aria-label="Main" className="relative">
      <div className={`hidden items-center sm:flex ${variant === "hero" ? "gap-6 xl:gap-8" : "gap-6"}`}>
        {marketingNav.map((item) => (
          <Link key={item.href} href={item.href} className={desktopLink}>
            {item.label}
          </Link>
        ))}
      </div>

      <button
        type="button"
        className="rounded-full border border-zinc-700 px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] text-zinc-400 sm:hidden"
        aria-expanded={open}
        aria-controls="site-nav-menu"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? "Close" : "Menu"}
      </button>

      {open && (
        <div
          id="site-nav-menu"
          className="fixed right-4 top-16 z-[80] w-[min(18rem,calc(100vw-2rem))] rounded-2xl border border-zinc-800 bg-[#0a0a0a] p-3 shadow-2xl shadow-black/50 sm:hidden"
        >
          <ul className="flex flex-col">
            {marketingNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-3 py-2.5 text-xs uppercase tracking-[0.2em] text-zinc-400 transition-colors hover:bg-zinc-900 hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
