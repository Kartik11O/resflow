import type { Metadata } from "next";
import Link from "next/link";
import { TeamPhoto } from "@/components/home/team-photo";
import { PageJsonLd, teamListSchema } from "@/components/seo/json-ld";
import { ContactCta, PageFrame, PageHero } from "@/components/seo/page-frame";
import { teamPath } from "@/lib/routes";
import { radiusCard } from "@/lib/responsive";
import { createPageMetadata } from "@/lib/seo";
import { teamPages } from "@/lib/team-pages";

export const metadata: Metadata = createPageMetadata({
  title: "Team — Vibhu, Raghav, Harshal & Amrit",
  description:
    "Meet the Resflow team: Vibhu Shrivastava (CEO & Founder), Raghav Shrivastava (Co-founder & COO), Harshal Pandav (UI/UX), and Amrit Bera (SEO).",
  path: "/team",
  keywords: [
    "Resflow team",
    "Vibhu Shrivastava",
    "Raghav Shrivastava",
    "Harshal Pandav",
    "Amrit Bera",
    "Vibhu Shrivastava Resflow",
    "Raghav Shrivastava Resflow",
    "Resflow founder",
    "Resflow COO",
  ],
});

export default function TeamIndexPage() {
  return (
    <PageFrame>
      <PageJsonLd
        path="/team"
        name="Resflow Team"
        description="The people behind Resflow — founders, UI/UX, and SEO."
        crumbs={[
          { name: "Resflow", path: "/" },
          { name: "Team", path: "/team" },
        ]}
        extras={[teamListSchema()]}
      />
      <PageHero
        eyebrow="The people"
        title="The Resflow team"
        description="Four people, one studio. Open a profile to see what each person owns — and so a search for their name has a real page to land on."
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Team", href: "/team" },
        ]}
      />

      <div className="mx-auto grid w-full max-w-6xl gap-5 px-6 pb-8 sm:grid-cols-2 lg:px-8 xl:max-w-7xl">
        {teamPages.map((person) => (
          <Link
            key={person.slug}
            href={teamPath(person.slug)}
            className={`${radiusCard} group overflow-hidden border border-zinc-800 bg-zinc-950`}
          >
            <div className="relative aspect-[16/10] bg-zinc-900">
              <TeamPhoto name={person.name} image={person.image} sizes="(max-width: 768px) 100vw, 50vw" />
            </div>
            <div className="p-6">
              <p className="text-[10px] uppercase tracking-[0.3em] text-zinc-500">{person.group}</p>
              <h2 className="font-display mt-2 text-3xl uppercase text-white">{person.name}</h2>
              <p className="mt-1 text-sm text-zinc-400">{person.role}</p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-500">{person.bio}</p>
              <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-zinc-300 group-hover:text-white">
                {`View ${person.name.split(" ")[0]}'s work →`}
              </p>
            </div>
          </Link>
        ))}
      </div>
      <ContactCta title="Work with this team" />
    </PageFrame>
  );
}
