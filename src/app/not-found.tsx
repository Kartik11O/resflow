import Link from "next/link";
import { PageFrame } from "@/components/seo/page-frame";
import { siteContainer } from "@/lib/responsive";

export default function NotFound() {
  return (
    <PageFrame>
      <div className={`${siteContainer} py-24 sm:py-32`}>
        <p className="text-[10px] uppercase tracking-[0.45em] text-zinc-600">404</p>
        <h1 className="font-display mt-3 text-[clamp(3rem,8vw,6rem)] uppercase leading-none text-white">
          Page not found
        </h1>
        <p className="mt-5 max-w-md text-zinc-500">
          That URL is not on resflow.in. Try the homepage, work, or services.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/"
            className="rounded-full bg-[#f0ebe3] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-zinc-950"
          >
            Home
          </Link>
          <Link
            href="/services"
            className="rounded-full border border-zinc-700 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white"
          >
            Services
          </Link>
          <Link
            href="/work"
            className="rounded-full border border-zinc-700 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white"
          >
            Work
          </Link>
        </div>
      </div>
    </PageFrame>
  );
}
