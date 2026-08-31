import { type ReactNode } from "react";
import { siteContainer } from "@/lib/responsive";

type SectionShellProps = {
  id?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  children: ReactNode;
  className?: string;
  borderTop?: boolean;
  borderBottom?: boolean;
  fullBleed?: boolean;
};

export function SectionShell({
  id,
  eyebrow,
  title,
  description,
  children,
  className = "",
  borderTop = true,
  borderBottom = false,
  fullBleed = false,
}: SectionShellProps) {
  return (
    <section
      id={id}
      className={`relative ${borderTop ? "border-t border-zinc-900" : ""} ${borderBottom ? "border-b border-zinc-900" : ""} ${className}`}
    >
      {(eyebrow || title || description) && (
        <div className={`${siteContainer} pt-20 pb-12 sm:pt-24 sm:pb-14`}>
          {eyebrow && (
            <p className="text-xs font-medium uppercase tracking-[0.35em] text-zinc-600">
              {eyebrow}
            </p>
          )}
          {title && (
            <h2 className="font-display mt-3 text-[clamp(3rem,5vw,5.5rem)] uppercase leading-none tracking-tight text-white">
              {title}
            </h2>
          )}
          {description && (
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-500 sm:text-lg">
              {description}
            </p>
          )}
        </div>
      )}
      <div className={fullBleed ? "" : `${siteContainer} pb-14 sm:pb-16`}>
        {children}
      </div>
    </section>
  );
}

export function SectionDivider() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-6 sm:py-8">
      <div className="h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
    </div>
  );
}
