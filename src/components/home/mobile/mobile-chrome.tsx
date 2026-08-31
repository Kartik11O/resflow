"use client";

import { type ReactNode } from "react";

export function MobileEyebrow({
  children,
  index,
}: {
  children: ReactNode;
  index?: string;
}) {
  return (
    <div className="flex items-center gap-3">
      {index && (
        <span className="font-display text-lg leading-none text-zinc-400">{index}</span>
      )}
      <p className="text-[10px] uppercase tracking-[0.45em] text-zinc-600">{children}</p>
    </div>
  );
}

export function MobileSectionTitle({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={`font-display text-[clamp(2.5rem,11vw,3.75rem)] uppercase leading-[0.92] tracking-tight text-white ${className}`}
    >
      {children}
    </h2>
  );
}

export function MobileSnapRow({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`mobile-snap-row -mx-6 flex flex-col gap-4 px-6 pb-1 sm:flex-row sm:overflow-x-auto sm:scrollbar-none ${className}`}
    >
      {children}
    </div>
  );
}

export function MobileSnapCard({
  children,
  className = "",
  width = "82vw",
}: {
  children: ReactNode;
  className?: string;
  width?: string;
}) {
  return (
    <div
      className={`w-full shrink-0 sm:max-w-[320px] ${className}`}
      style={width !== "82vw" ? { width } : undefined}
    >
      {children}
    </div>
  );
}

export function MobileCtaLink({
  href,
  children,
  primary,
}: {
  href: string;
  children: ReactNode;
  primary?: boolean;
}) {
  return (
    <a
      href={href}
      className={
        primary
          ? "inline-flex items-center justify-center rounded-full bg-[#f0ebe3] px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-950"
          : "inline-flex items-center justify-center rounded-full border border-zinc-700 px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-300"
      }
    >
      {children}
    </a>
  );
}
