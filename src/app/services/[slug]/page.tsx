import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageJsonLd, serviceSchema } from "@/components/seo/json-ld";
import { ContactCta, PageFrame, PageHero } from "@/components/seo/page-frame";
import { faqs } from "@/lib/data";
import { servicePath } from "@/lib/routes";
import { radiusCard } from "@/lib/responsive";
import { createPageMetadata } from "@/lib/seo";
import { getServicePage, servicePages } from "@/lib/seo-pages";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return servicePages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getServicePage(slug);
  if (!page) return {};
  return createPageMetadata({
    title: page.seoTitle,
    description: page.seoDescription,
    path: servicePath(page.slug),
    keywords: [page.title, page.seoTitle],
  });
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const page = getServicePage(slug);
  if (!page) notFound();

  const related = servicePages.filter((item) => item.slug !== page.slug).slice(0, 3);

  return (
    <PageFrame>
      <PageJsonLd
        path={servicePath(page.slug)}
        name={page.seoTitle}
        description={page.seoDescription}
        type="Service"
        crumbs={[
          { name: "Resflow", path: "/" },
          { name: "Services", path: "/services" },
          { name: page.title, path: servicePath(page.slug) },
        ]}
        extras={[
          serviceSchema(page.slug),
          {
            "@type": "FAQPage",
            mainEntity: [...page.faqs, faqs[4]].filter(Boolean).map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: { "@type": "Answer", text: faq.answer },
            })),
          },
        ]}
      />
      <PageHero
        eyebrow="Service"
        title={page.headline}
        description={page.intro}
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Services", href: "/services" },
          { name: page.title, href: servicePath(page.slug) },
        ]}
      />

      <div className="mx-auto w-full max-w-6xl space-y-12 px-6 pb-8 lg:px-8 xl:max-w-7xl">
        <section>
          <h2 className="font-display text-3xl uppercase text-white">Who it is for</h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-500">{page.audience}</p>
        </section>

        <section>
          <h2 className="font-display text-3xl uppercase text-white">What you get</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {page.outcomes.map((item) => (
              <li key={item} className={`${radiusCard} border border-zinc-800 bg-zinc-950 px-5 py-4 text-sm text-zinc-400`}>
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="font-display text-3xl uppercase text-white">How we work</h2>
          <ol className="mt-5 grid gap-3 md:grid-cols-2">
            {page.process.map((step, index) => (
              <li key={step.title} className={`${radiusCard} border border-zinc-800 bg-zinc-950 p-6`}>
                <p className="font-display text-xl tracking-wide text-zinc-300">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 text-lg text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-500">{step.detail}</p>
              </li>
            ))}
          </ol>
        </section>

        {page.faqs.length > 0 && (
          <section>
            <h2 className="font-display text-3xl uppercase text-white">Questions</h2>
            <dl className="mt-5 space-y-4">
              {page.faqs.map((faq) => (
                <div key={faq.question} className={`${radiusCard} border border-zinc-800 bg-zinc-950 p-6`}>
                  <dt className="text-sm font-medium text-white">{faq.question}</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-zinc-500">{faq.answer}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        <section>
          <h2 className="font-display text-3xl uppercase text-white">Other services</h2>
          <ul className="mt-5 flex flex-wrap gap-3">
            {related.map((item) => (
              <li key={item.slug}>
                <Link
                  href={servicePath(item.slug)}
                  className="inline-flex rounded-full border border-zinc-800 px-4 py-2 text-xs uppercase tracking-wider text-zinc-400 hover:border-zinc-600 hover:text-white"
                >
                  {item.title}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/work"
                className="inline-flex rounded-full border border-zinc-800 px-4 py-2 text-xs uppercase tracking-wider text-zinc-400 hover:border-zinc-600 hover:text-white"
              >
                See work
              </Link>
            </li>
          </ul>
        </section>
      </div>
      <ContactCta />
    </PageFrame>
  );
}
