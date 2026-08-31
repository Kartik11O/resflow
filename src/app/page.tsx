import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { Hero } from "@/components/home/hero";
import { EditorialBreak } from "@/components/home/editorial-break";
import { MarqueeBand } from "@/components/home/marquee-band";
import { SpotifySection } from "@/components/home/spotify-section";
import { ServicesSection } from "@/components/home/services-section";
import { HorizontalProjects } from "@/components/home/horizontal-projects";
import { AgencyCta } from "@/components/home/agency-cta";
import { Testimonials } from "@/components/home/testimonials";
import { TeamSection } from "@/components/home/team-section";
import { Contact } from "@/components/home/contact";
import { FaqSection } from "@/components/home/faq-section";
import { SiteFooter } from "@/components/home/site-footer";
import { SectionNav } from "@/components/home/section-nav";
import { PageEffects } from "@/components/home/page-effects";
import { createPageMetadata } from "@/lib/seo";
import { HomeJsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = createPageMetadata({
  title: "Resflow | Web Design, Wix & Next.js Development Studio",
  absoluteTitle: true,
  description:
    "Resflow — official website at resflow.in. Custom Wix and Next.js web design, development, SEO, and launch for salons, startups, and brands worldwide.",
  path: "/",
  keywords: [
    "Resflow",
    "Resflow.in",
    "Resflow official",
    "Resflow web agency",
    "hire Resflow",
  ],
});

const ScrollShowcase = dynamic(
  () => import("@/components/home/scroll-showcase").then((m) => ({ default: m.ScrollShowcase })),
  { loading: () => null },
);

const ThreeModelSection = dynamic(
  () => import("@/components/home/three-model-section").then((m) => ({ default: m.ThreeModelSection })),
  { loading: () => null },
);

const SkillsSection = dynamic(
  () => import("@/components/home/skills-section").then((m) => ({ default: m.SkillsSection })),
  { loading: () => null },
);

const GlitchMarquee = dynamic(
  () => import("@/components/home/glitch-marquee").then((m) => ({ default: m.GlitchMarquee })),
  { loading: () => null },
);

export default function Home() {
  return (
    <>
      <HomeJsonLd />
      <PageEffects />
      <SectionNav />
      <main id="main-content" className="relative z-[2]" aria-label="Resflow portfolio and services">
        <div id="hero">
          <Hero />
        </div>
        <ScrollShowcase />
        <HorizontalProjects />
        <EditorialBreak />
        <MarqueeBand text="Design · Develop · Wix · Ship" variant="muted" />
        <ThreeModelSection />
        <SkillsSection />
        <MarqueeBand text="Resflow · Wix · Next.js · Design" variant="accent" />
        <ServicesSection />
        <AgencyCta />
        <GlitchMarquee text="resflow resflow resflow resflow" />
        <TeamSection />
        <Testimonials />
        <FaqSection />
        <SpotifySection />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
