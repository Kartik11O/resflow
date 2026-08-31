"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { teamGroups } from "@/lib/data";
import { TeamPhoto } from "@/components/home/team-photo";
import { teamPath } from "@/lib/routes";
import { fadeUp, scrollTransition, staggerContainer, viewportOnce } from "@/lib/motion";
import { SectionShell } from "@/components/home/section-shell";
import { usePerformance } from "@/components/providers/performance-provider";
import { MobileEyebrow, MobileSectionTitle } from "@/components/home/mobile/mobile-chrome";

function TeamMobile() {
  return (
    <section id="team" className="border-t border-zinc-900 bg-[#0a0a0a] px-6 py-16">
      <MobileEyebrow index="06">The people</MobileEyebrow>
      <MobileSectionTitle className="mt-4">Team</MobileSectionTitle>
      <p className="mt-3 max-w-sm text-sm leading-relaxed text-zinc-500">
        Designers, developers, and strategists shipping polished products together.
      </p>

      <div className="mt-10 space-y-10">
        {teamGroups.map((group) => (
          <div key={group.title}>
            <div className="mb-4 flex items-center gap-3">
              <p className="text-[10px] uppercase tracking-[0.35em] text-zinc-600">{group.title}</p>
              <span className="h-px flex-1 bg-zinc-900" />
              <span className="text-[10px] tabular-nums text-zinc-700">{group.members.length}</span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {group.members.map((member) => (
                <Link
                  key={member.name}
                  href={teamPath(member.slug)}
                  className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950"
                >
                  <article>
                    <div className="relative aspect-[3/4] bg-zinc-900">
                      <TeamPhoto name={member.name} image={member.image} sizes="45vw" />
                      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/25 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 p-3">
                        <h3 className="font-display text-lg uppercase leading-none text-white">
                          {member.name}
                        </h3>
                        <p className="mt-1.5 text-[10px] leading-snug text-zinc-400">{member.role}</p>
                      </div>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>

      <a
        href="#contact"
        className="mt-10 flex items-center justify-between rounded-2xl border border-zinc-800 bg-zinc-950 px-5 py-4"
      >
        <div>
          <p className="text-[10px] uppercase tracking-[0.3em] text-zinc-600">Join the team</p>
          <p className="mt-1 text-sm text-zinc-300">We&apos;re always open to great collaborators</p>
        </div>
        <span className="text-zinc-500" aria-hidden>
          →
        </span>
      </a>
    </section>
  );
}

export function TeamSection() {
  const { isPhone } = usePerformance();

  if (isPhone) {
    return <TeamMobile />;
  }

  return (
    <SectionShell
      id="team"
      eyebrow="The people"
      title="Team"
      description="Designers, developers, and strategists working together to ship polished digital products."
    >
      <div className="space-y-16 sm:space-y-20">
        {teamGroups.map((group) => (
          <div key={group.title}>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={scrollTransition}
              className="mb-8 text-[10px] uppercase tracking-[0.45em] text-zinc-600"
            >
              {group.title}
            </motion.p>

            <motion.div
              variants={staggerContainer(0.08)}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className={`grid gap-6 ${group.members.length > 2 ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2"}`}
            >
              {group.members.map((member) => (
                <motion.article
                  key={member.name}
                  variants={fadeUp}
                  transition={scrollTransition}
                  whileHover={{ y: -6, borderColor: "rgba(255,255,255,0.12)" }}
                  className="group overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950/80"
                >
                  <Link href={teamPath(member.slug)} className="block">
                    <div className="relative aspect-[4/5] overflow-hidden bg-zinc-900">
                      <TeamPhoto
                        name={member.name}
                        image={member.image}
                        sizes="(max-width: 768px) 100vw, 50vw"
                        hoverZoom
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-80" />
                    </div>

                    <div className="p-6">
                      <h3 className="font-display text-2xl uppercase tracking-tight text-white">
                        {member.name}
                      </h3>
                      <p className="mt-1 text-sm text-zinc-400">{member.role}</p>
                      {member.bio && (
                        <p className="mt-3 text-sm leading-relaxed text-zinc-500">{member.bio}</p>
                      )}
                      <p className="mt-4 text-xs uppercase tracking-wider text-zinc-500 group-hover:text-zinc-300">
                        View profile →
                      </p>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </motion.div>
          </div>
        ))}
      </div>
    </SectionShell>
  );
}
