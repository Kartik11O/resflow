import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageJsonLd, projectSchema } from "@/components/seo/json-ld";
import { ContactCta, PageFrame, PageHero } from "@/components/seo/page-frame";
import { servicePath, workPath } from "@/lib/routes";
import { radiusCard } from "@/lib/responsive";
import { createPageMetadata } from "@/lib/seo";
import { getProjectPage, projectPages, servicePages } from "@/lib/seo-pages";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projectPages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getProjectPage(slug);
  if (!page) return {};
  return createPageMetadata({
    title: page.seoTitle,
    description: page.seoDescription,
    path: workPath(page.slug),
    keywords: [page.title, page.category, ...page.tech],
  });
}

export default async function WorkDetailPage({ params }: Props) {
  const { slug } = await params;
  const page = getProjectPage(slug);
  if (!page) notFound();

  const more = projectPages.filter((item) => item.slug !== page.slug).slice(0, 3);

  return (
    <PageFrame>
      <PageJsonLd
        path={workPath(page.slug)}
        name={page.seoTitle}
        description={page.seoDescription}
        type="CreativeWork"
        crumbs={[
          { name: "Resflow", path: "/" },
          { name: "Work", path: "/work" },
          { name: page.title, path: workPath(page.slug) },
        ]}
        extras={[projectSchema(page.slug)]}
      />
      <PageHero
        eyebrow={page.category}
        title={page.title}
        description={page.desc}
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Work", href: "/work" },
          { name: page.title, href: workPath(page.slug) },
        ]}
      />

      <div className="mx-auto w-full max-w-6xl space-y-10 px-6 pb-8 lg:px-8 xl:max-w-7xl">
        <div className={`relative aspect-[16/8] overflow-hidden ${radiusCard} border border-zinc-800`}>
          <Image
            src={page.image}
            alt={`Screenshot of the ${page.title} website — Resflow project for Aesken`}
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {[
            { label: "Challenge", text: page.challenge },
            { label: "Approach", text: page.approach },
            { label: "Outcome", text: page.outcome },
          ].map((block) => (
            <section key={block.label} className={`${radiusCard} border border-zinc-800 bg-zinc-950 p-6`}>
              <h2 className="text-[10px] uppercase tracking-[0.3em] text-zinc-500">{block.label}</h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">{block.text}</p>
            </section>
          ))}
        </div>

        <p className="text-sm text-zinc-500">
          Stack: {page.tech.join(" · ")} · {page.year}
          {"client" in page && typeof page.client === "string" ? ` · Delivered via ${page.client}` : null}
        </p>

        {page.demo ? (
          <p>
            <a
              href={page.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex text-sm font-medium text-zinc-300 underline-offset-4 hover:text-white hover:underline"
            >
              View live site
            </a>
          </p>
        ) : null}

        <p className="text-sm text-zinc-500">
          Looking for a similar build? See{" "}
          <Link href="/services" className="text-zinc-300 underline-offset-4 hover:underline">
            services
          </Link>{" "}
          or{" "}
          <Link href={servicePath("wix-websites")} className="text-zinc-300 underline-offset-4 hover:underline">
            Wix websites
          </Link>{" "}
          and{" "}
          <Link href={servicePath("nextjs-development")} className="text-zinc-300 underline-offset-4 hover:underline">
            Next.js development
          </Link>
          .
        </p>

        <section>
          <h2 className="font-display text-3xl uppercase text-white">More work</h2>
          <ul className="mt-5 flex flex-wrap gap-3">
            {more.map((item) => (
              <li key={item.slug}>
                <Link
                  href={workPath(item.slug)}
                  className="inline-flex rounded-full border border-zinc-800 px-4 py-2 text-xs uppercase tracking-wider text-zinc-400 hover:border-zinc-600 hover:text-white"
                >
                  {item.title}
                </Link>
              </li>
            ))}
            {servicePages.slice(0, 2).map((service) => (
              <li key={service.slug}>
                <Link
                  href={servicePath(service.slug)}
                  className="inline-flex rounded-full border border-zinc-800 px-4 py-2 text-xs uppercase tracking-wider text-zinc-400 hover:border-zinc-600 hover:text-white"
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <ContactCta />
    </PageFrame>
  );
}
