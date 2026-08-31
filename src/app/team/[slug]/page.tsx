import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TeamPhoto } from "@/components/home/team-photo";
import { PageJsonLd, personSchema } from "@/components/seo/json-ld";
import { ContactCta, PageFrame, PageHero } from "@/components/seo/page-frame";
import { teamPath } from "@/lib/routes";
import { radiusCard } from "@/lib/responsive";
import { createPageMetadata } from "@/lib/seo";
import { getTeamPage, teamPages } from "@/lib/team-pages";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return teamPages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getTeamPage(slug);
  if (!page) return {};
  return createPageMetadata({
    title: page.seoTitle,
    description: page.seoDescription,
    path: teamPath(page.slug),
    keywords: page.keywords,
    absoluteTitle: true,
    replaceKeywords: true,
  });
}

export default async function TeamProfilePage({ params }: Props) {
  const { slug } = await params;
  const page = getTeamPage(slug);
  if (!page) notFound();

  const others = teamPages.filter((item) => item.slug !== page.slug);

  return (
    <PageFrame>
      <PageJsonLd
        path={teamPath(page.slug)}
        name={page.seoTitle}
        description={page.seoDescription}
        type="ProfilePage"
        crumbs={[
          { name: "Resflow", path: "/" },
          { name: "Team", path: "/team" },
          { name: page.name, path: teamPath(page.slug) },
        ]}
        extras={[
          personSchema(page.slug),
          {
            "@type": "FAQPage",
            mainEntity: page.faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: { "@type": "Answer", text: faq.answer },
            })),
          },
        ]}
      />
      <PageHero
        eyebrow={page.role}
        title={page.name}
        description={page.headline}
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Team", href: "/team" },
          { name: page.name, href: teamPath(page.slug) },
        ]}
      />

      <div className="mx-auto w-full max-w-6xl space-y-12 px-6 pb-8 lg:px-8 xl:max-w-7xl">
        <section className="grid gap-8 lg:grid-cols-[minmax(0,280px)_1fr] lg:items-start">
          <div className={`${radiusCard} relative aspect-[4/5] overflow-hidden border border-zinc-800 bg-zinc-900 lg:aspect-auto lg:min-h-[22rem]`}>
            <TeamPhoto name={page.name} image={page.image} sizes="320px" />
          </div>
          <div className="space-y-4 text-base leading-relaxed text-zinc-400">
            {page.intro.map((paragraph) => (
              <p key={paragraph.slice(0, 48)}>{paragraph}</p>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-display text-3xl uppercase text-white">What {page.name.split(" ")[0]} owns</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {page.focus.map((item) => (
              <li key={item} className={`${radiusCard} border border-zinc-800 bg-zinc-950 px-5 py-4 text-sm text-zinc-400`}>
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="font-display text-3xl uppercase text-white">Work at Resflow</h2>
          <ol className="mt-5 grid gap-3 md:grid-cols-2">
            {page.work.map((item, index) => (
              <li key={item.title} className={`${radiusCard} border border-zinc-800 bg-zinc-950 p-6`}>
                <p className="font-display text-xl tracking-wide text-zinc-300">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 text-lg text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-500">{item.detail}</p>
              </li>
            ))}
          </ol>
        </section>

        {page.faqs.length > 0 && (
          <section>
            <h2 className="font-display text-3xl uppercase text-white">
              About {page.name}
            </h2>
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
          <h2 className="font-display text-3xl uppercase text-white">The rest of the team</h2>
          <ul className="mt-5 flex flex-wrap gap-3">
            {others.map((person) => (
              <li key={person.slug}>
                <Link
                  href={teamPath(person.slug)}
                  className="inline-flex rounded-full border border-zinc-800 px-4 py-2 text-xs uppercase tracking-wider text-zinc-400 hover:border-zinc-600 hover:text-white"
                >
                  {person.name}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/team"
                className="inline-flex rounded-full border border-zinc-800 px-4 py-2 text-xs uppercase tracking-wider text-zinc-400 hover:border-zinc-600 hover:text-white"
              >
                All team
              </Link>
            </li>
          </ul>
        </section>
      </div>
      <ContactCta
        title={`Work with ${page.name.split(" ")[0]}`}
        body={`Mention ${page.name} when you write — or start a project and we will route it to the right person.`}
      />
    </PageFrame>
  );
}
