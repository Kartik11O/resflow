import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageJsonLd } from "@/components/seo/json-ld";
import { ContactCta, PageFrame, PageHero } from "@/components/seo/page-frame";
import { workPath } from "@/lib/routes";
import { radiusCard } from "@/lib/responsive";
import { createPageMetadata, siteUrl } from "@/lib/seo";
import { projectPages } from "@/lib/seo-pages";

export const metadata: Metadata = createPageMetadata({
  title: "Work",
  absoluteTitle: true,
  description:
    "Resflow work for Aesken clients — web design, website development, booking system development, and custom software for salons and brands in Germany.",
  path: "/work",
  keywords: [
    "Resflow portfolio",
    "Aesken agency",
    "salon booking software",
    "custom booking application",
    "Wix salon website",
  ],
});

export default function WorkIndexPage() {
  return (
    <PageFrame>
      <PageJsonLd
        path="/work"
        name="Work & Case Studies"
        description="Resflow projects for Aesken clients: salon booking software, custom applications, and website design."
        crumbs={[
          { name: "Resflow", path: "/" },
          { name: "Work", path: "/work" },
        ]}
        extras={[
          {
            "@type": "ItemList",
            name: "Selected Projects",
            itemListElement: projectPages.map((project, index) => ({
              "@type": "ListItem",
              position: index + 1,
              url: `${siteUrl}${workPath(project.slug)}`,
              name: project.title,
            })),
          },
        ]}
      />
      <PageHero
        eyebrow="Selected projects"
        title="Our work"
        description="Salon booking systems, custom software, and website design we shipped with Aesken for clients in Germany and beyond."
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Work", href: "/work" },
        ]}
      />
      <div className="mx-auto grid w-full max-w-6xl gap-5 px-6 pb-8 sm:grid-cols-2 lg:px-8 xl:max-w-7xl">
        {projectPages.map((project) => (
          <Link
            key={project.slug}
            href={workPath(project.slug)}
            className={`${radiusCard} group overflow-hidden border border-zinc-800 bg-zinc-950`}
          >
            <div className="relative aspect-[16/10]">
              <Image
                src={project.image}
                alt={`${project.title} — ${project.category} project by Resflow`}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="p-6">
              <p className="text-[10px] uppercase tracking-[0.3em] text-zinc-500">
                {project.category} · {project.year}
              </p>
              <h2 className="font-display mt-2 text-3xl uppercase text-white">{project.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-500">{project.desc}</p>
            </div>
          </Link>
        ))}
      </div>
      <ContactCta title="Have a similar brief?" />
    </PageFrame>
  );
}
