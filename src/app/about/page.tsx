import type { Metadata } from "next";
import Link from "next/link";
import { teamGroups } from "@/lib/data";
import { TeamPhoto } from "@/components/home/team-photo";
import { PageJsonLd } from "@/components/seo/json-ld";
import { ContactCta, PageFrame, PageHero } from "@/components/seo/page-frame";
import { teamPath } from "@/lib/routes";
import { radiusCard } from "@/lib/responsive";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "About Resflow",
  absoluteTitle: true,
  description:
    "About Resflow — web design, website development, booking systems, and custom software delivered with partners like Aesken for salons and brands.",
  path: "/about",
  keywords: [
    "about Resflow",
    "Resflow studio",
    "web design studio",
    "Vibhu Shrivastava",
    "Raghav Shrivastava",
    "Harshal Pandav",
    "Amrit Bera",
  ],
});

export default function AboutPage() {
  return (
    <PageFrame>
      <PageJsonLd
        path="/about"
        name="About Resflow"
        description="Remote web design and development studio building Next.js and Wix sites."
        type="AboutPage"
        crumbs={[
          { name: "Resflow", path: "/" },
          { name: "About", path: "/about" },
        ]}
      />
      <PageHero
        eyebrow="The studio"
        title="We build websites that flow."
        description="Resflow is a design and development studio. We ship websites, booking software, and business automation — often alongside agency partners such as Aesken."
        crumbs={[
          { name: "Home", href: "/" },
          { name: "About", href: "/about" },
        ]}
      />

      <div className="mx-auto w-full max-w-6xl space-y-12 px-6 pb-8 lg:px-8 xl:max-w-7xl">
        <section className="max-w-2xl space-y-4 text-base leading-relaxed text-zinc-400">
          <p>
            Most sites add noise. We prefer clarity: fast pages, readable structure, and{" "}
            <strong className="font-normal text-zinc-300">digital solutions</strong> that match how a
            business actually runs — whether that is{" "}
            <Link href="/services/wix-websites" className="text-zinc-200 underline-offset-4 hover:underline">
              web design on Wix Studio
            </Link>
            , custom{" "}
            <Link href="/services/nextjs-development" className="text-zinc-200 underline-offset-4 hover:underline">
              website development on Next.js
            </Link>
            , or{" "}
            <strong className="font-normal text-zinc-300">booking system development</strong> and{" "}
            <strong className="font-normal text-zinc-300">custom software development</strong> for
            salons and service brands.
          </p>
          <p>
            Much of our salon and beauty work ships through{" "}
            <strong className="font-normal text-zinc-300">Aesken</strong> — website design,
            booking applications, and{" "}
            <strong className="font-normal text-zinc-300">business automation</strong> for clients
            such as Eva Kraus Masterstylist, Beauty Atelier Adelsdorf, Aesthetics Höchstadt, Raykey,
            Kuhnle Gold, and Cycleique Studio. See{" "}
            <Link href="/work" className="text-zinc-200 underline-offset-4 hover:underline">
              case studies
            </Link>{" "}
            for each live project.
          </p>
          <p>
            We work worldwide in English with agencies, startups, and teams that want design and
            engineering in one place. Questions? See the{" "}
            <Link href="/faq" className="text-zinc-200 underline-offset-4 hover:underline">
              FAQ
            </Link>{" "}
            or{" "}
            <Link href="/contact" className="text-zinc-200 underline-offset-4 hover:underline">
              contact
            </Link>
            .
          </p>
        </section>

        {teamGroups.map((group) => (
          <section key={group.title}>
            <h2 className="font-display text-3xl uppercase text-white">{group.title}</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {group.members.map((member) => (
                <li key={member.name}>
                  <Link
                    href={teamPath(member.slug)}
                    className={`${radiusCard} block overflow-hidden border border-zinc-800 bg-zinc-950 transition-colors hover:border-zinc-600`}
                  >
                    <div className="relative aspect-[16/10] bg-zinc-900">
                      <TeamPhoto name={member.name} image={member.image} sizes="50vw" />
                    </div>
                    <div className="p-6">
                      <p className="text-lg text-white">{member.name}</p>
                      <p className="mt-1 text-xs uppercase tracking-[0.2em] text-zinc-500">{member.role}</p>
                      <p className="mt-3 text-sm leading-relaxed text-zinc-500">{member.bio}</p>
                      <p className="mt-4 text-xs uppercase tracking-wider text-zinc-400">View profile →</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <ContactCta />
    </PageFrame>
  );
}
