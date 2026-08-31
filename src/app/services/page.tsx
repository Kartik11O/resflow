import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageJsonLd } from "@/components/seo/json-ld";
import { ContactCta, PageFrame, PageHero } from "@/components/seo/page-frame";
import { servicePath } from "@/lib/routes";
import { radiusCard } from "@/lib/responsive";
import { createPageMetadata, siteUrl } from "@/lib/seo";
import { servicePages } from "@/lib/seo-pages";

export const metadata: Metadata = createPageMetadata({
  title: "Web Design, Wix & Next.js Services",
  description:
    "Resflow services: brand and UI design, custom Next.js development, Wix Studio and Velo sites, motion, and launch — one studio from first call to production.",
  path: "/services",
  keywords: ["web design services", "Wix website agency", "Next.js development services"],
});

export default function ServicesIndexPage() {
  return (
    <PageFrame>
      <PageJsonLd
        path="/services"
        name="Web Design, Wix & Next.js Services"
        description="Brand design, Next.js, Wix Studio, motion, and launch from Resflow."
        crumbs={[
          { name: "Resflow", path: "/" },
          { name: "Services", path: "/services" },
        ]}
        extras={[
          {
            "@type": "ItemList",
            name: "Resflow Services",
            itemListElement: servicePages.map((service, index) => ({
              "@type": "ListItem",
              position: index + 1,
              url: `${siteUrl}${servicePath(service.slug)}`,
              name: service.title,
            })),
          },
        ]}
      />
      <PageHero
        eyebrow="What we do"
        title="Services"
        description="Five offers, one team. Design and build on Next.js or Wix — then launch with SEO already in the file."
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Services", href: "/services" },
        ]}
      />
      <div className="mx-auto w-full max-w-6xl px-6 pb-8 lg:px-8 xl:max-w-7xl">
        <div className="grid gap-3 md:grid-cols-2">
          {servicePages.map((service, index) => (
            <article
              key={service.slug}
              className={`${radiusCard} flex flex-col border border-zinc-800 bg-zinc-950 p-7 sm:p-8`}
            >
              <span className="font-display text-xl tracking-wide text-zinc-300">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h2 className="font-display mt-5 text-3xl uppercase leading-none text-white">
                {service.title}
              </h2>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-zinc-500 sm:text-base">
                {service.intro}
              </p>
              <Link
                href={servicePath(service.slug)}
                className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white"
              >
                Read about {service.title.toLowerCase()}
                <ArrowUpRight size={14} />
              </Link>
            </article>
          ))}
        </div>
      </div>
      <ContactCta />
    </PageFrame>
  );
}
