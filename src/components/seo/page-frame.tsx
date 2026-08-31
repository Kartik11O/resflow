import Link from "next/link";
import { siteConfig } from "@/lib/data";
import { siteContainer } from "@/lib/responsive";
import { SiteFooter } from "@/components/home/site-footer";
import { SiteNavbar } from "@/components/nav/site-navbar";

export function InnerHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-900/80 bg-[#0a0a0a]/90 backdrop-blur-md">
      <div className={`${siteContainer} flex items-center justify-between py-4`}>
        <Link href="/" className="font-display text-lg uppercase tracking-wide text-white">
          {siteConfig.name}
        </Link>
        <SiteNavbar />
        <Link
          href="/contact"
          className="hidden rounded-full border border-zinc-700 px-4 py-2 text-xs uppercase tracking-[0.2em] text-zinc-300 transition-colors hover:border-zinc-500 hover:text-white sm:inline-flex"
        >
          Contact
        </Link>
      </div>
    </header>
  );
}

export function PageFrame({ children }: { children: React.ReactNode }) {
  return (
    <>
      <InnerHeader />
      <main id="main-content" className="relative z-[2]">
        {children}
      </main>
      <SiteFooter />
    </>
  );
}

export function Breadcrumbs({
  items,
}: {
  items: { name: string; href: string }[];
}) {
  return (
    <nav aria-label="Breadcrumb" className="text-[11px] uppercase tracking-[0.22em] text-zinc-500">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, index) => {
          const last = index === items.length - 1;
          return (
            <li key={item.href} className="flex items-center gap-2">
              {index > 0 && <span className="text-zinc-700">/</span>}
              {last ? (
                <span className="text-zinc-300">{item.name}</span>
              ) : (
                <Link href={item.href} className="hover:text-white">
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
  crumbs,
}: {
  eyebrow: string;
  title: string;
  description: string;
  crumbs: { name: string; href: string }[];
}) {
  return (
    <div className={`${siteContainer} pb-10 pt-14 sm:pb-12 sm:pt-20`}>
      <Breadcrumbs items={crumbs} />
      <p className="mt-8 text-[10px] uppercase tracking-[0.45em] text-zinc-600">{eyebrow}</p>
      <h1 className="font-display mt-3 max-w-4xl text-[clamp(2.75rem,6vw,5.5rem)] uppercase leading-[0.9] tracking-tight text-white">
        {title}
      </h1>
      <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-500 sm:text-lg">
        {description}
      </p>
    </div>
  );
}

export function ContactCta({
  title = "Start a project",
  body = "Tell us what you are building — Wix, Next.js, or a redesign. We reply within one business day.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <div className={`${siteContainer} pb-20 sm:pb-24`}>
      <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-zinc-800 bg-zinc-950/50 p-8 sm:flex-row sm:items-center sm:p-10">
        <div>
          <p className="font-display text-2xl uppercase tracking-tight text-white sm:text-3xl">{title}</p>
          <p className="mt-3 max-w-md text-sm text-zinc-500 sm:text-base">{body}</p>
        </div>
        <Link
          href="/contact"
          className="inline-flex shrink-0 items-center rounded-full border border-zinc-600 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:border-white hover:bg-white hover:text-zinc-950"
        >
          Get in touch
        </Link>
      </div>
    </div>
  );
}
