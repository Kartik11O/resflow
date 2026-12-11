import { teamGroups, type TeamMember } from "@/lib/data";

export type TeamPage = TeamMember & {
  group: string;
  seoTitle: string;
  seoDescription: string;
  headline: string;
  intro: string[];
  focus: string[];
  work: { title: string; detail: string }[];
  faqs: { question: string; answer: string }[];
  keywords: string[];
};

type TeamCopy = Omit<TeamPage, keyof TeamMember | "group">;

const teamCopy: Record<string, TeamCopy> = {
  "vibhu-shrivastava": {
    seoTitle: "Vibhu Shrivastava — CEO & Founder of Resflow",
    seoDescription:
      "Vibhu Shrivastava is the CEO and founder of Resflow (resflow.in). He leads studio direction and client relationships from first brief to website launch.",
    headline: "Studio direction, first call to launch.",
    intro: [
      "Vibhu Shrivastava is the CEO and founder of Resflow, the web design and development studio at resflow.in. He started the studio so brands could get design, Wix or Next.js builds, SEO, and launch from one team instead of handing a file between three vendors.",
      "His work is the front of the studio: first conversations, scope, and whether a project should live on Wix Studio or custom Next.js. Vibhu stays on the account until the site is live — not only the pitch.",
      "If you searched for Vibhu Shrivastava, Resflow founder, or Resflow CEO, this is his profile at the studio he runs.",
    ],
    focus: [
      "Founding direction for Resflow and the brand clients meet first",
      "Client relationships from discovery through launch sign-off",
      "Choosing Wix Studio vs Next.js against the real brief",
      "Keeping design, build, and SEO in one conversation",
    ],
    work: [
      {
        title: "Studio and client fit",
        detail:
          "Vibhu Shrivastava takes the first brief, maps what the brand actually needs, and decides what Resflow should ship — a Wix site the owner can edit, or a Next.js build on Vercel.",
      },
      {
        title: "Salon and local-business launches",
        detail:
          "For hair salon and local brands, he shapes booking, gallery, and service-menu projects so the live site matches how the business already works on the floor.",
      },
      {
        title: "Launch sign-off",
        detail:
          "Before go-live he reviews the story, the offer, and whether the site is ready for real traffic — not just a staging preview.",
      },
    ],
    faqs: [
      {
        question: "Who is Vibhu Shrivastava?",
        answer:
          "Vibhu Shrivastava is the CEO and founder of Resflow, a remote web design and development studio at resflow.in that builds Wix and Next.js websites.",
      },
      {
        question: "What does Vibhu Shrivastava do at Resflow?",
        answer:
          "He sets studio direction and leads client relationships — from the first brief and stack choice through launch.",
      },
    ],
    keywords: [
      "Vibhu Shrivastava",
      "Vibhu Shrivastava Resflow",
      "Vibhu Shrivastava CEO",
      "Vibhu Shrivastava founder",
      "Vibhu Shrivastava CEO founder Resflow",
      "who is Vibhu Shrivastava",
      "Resflow founder",
      "Resflow CEO",
      "Vibhu Shrivastava web design",
      "Vibhu Shrivastava Wix",
    ],
  },
  "raghav-shrivastava": {
    seoTitle: "Raghav Shrivastava — Co-founder & COO of Resflow",
    seoDescription:
      "Raghav Shrivastava is co-founder and COO of Resflow (resflow.in). He runs delivery and operations so design, development, and launch stay on one track.",
    headline: "Delivery that stays on the track.",
    intro: [
      "Raghav Shrivastava is co-founder and COO of Resflow. He runs how work moves through the studio: timelines, handoffs between design and engineering, and the path from staging to a live site on Vercel or Wix.",
      "Where the brief is messy, Raghav Shrivastava turns it into a sequence — design, build, motion, SEO, launch — so clients are not waiting on a black box. He owns operations so the founder conversation and the shipped site stay aligned.",
      "Searches for Raghav Shrivastava, Raghav Shrivastava Resflow, or Resflow COO should land here: his work page at the studio he co-founded.",
    ],
    focus: [
      "Operations and delivery for every Resflow engagement",
      "Keeping design, Next.js or Wix build, and launch on one timeline",
      "Production deploys, previews, and cutover checklists",
      "Process: Built to Flow — design, develop, motion, launch",
    ],
    work: [
      {
        title: "Delivery and operations",
        detail:
          "Raghav Shrivastava plans the build, unblocks design and engineering, and keeps the client on a date they can trust. Scope changes go through him so the site still ships.",
      },
      {
        title: "Next.js and Vercel production",
        detail:
          "He runs the path from preview to production: Next.js App Router builds, environment checks, and the go-live cutover on Vercel for custom sites.",
      },
      {
        title: "Wix and custom-code handoff",
        detail:
          "When a project mixes Wix Studio with later Next.js work — or the other way — Raghav maps URLs, redirects, and who edits what after launch.",
      },
      {
        title: "Studio process",
        detail:
          "The public process on resflow.in (design → develop → motion → launch) is the same track he uses internally so a project does not stall between teams.",
      },
    ],
    faqs: [
      {
        question: "Who is Raghav Shrivastava?",
        answer:
          "Raghav Shrivastava is the co-founder and chief operating officer of Resflow, the web design studio at resflow.in. He runs delivery and operations.",
      },
      {
        question: "What does Raghav Shrivastava do at Resflow?",
        answer:
          "As COO he owns timelines, handoffs, and launch — so UI, Next.js or Wix development, SEO, and go-live stay on one track.",
      },
      {
        question: "How do I contact Raghav Shrivastava at Resflow?",
        answer:
          "Write to resflow.design@gmail.com and mention Raghav Shrivastava, or start a project on the Resflow contact page. The studio replies in one business day.",
      },
    ],
    keywords: [
      "Raghav Shrivastava",
      "Raghav Shrivastava Resflow",
      "Raghav Shrivastava COO",
      "Raghav Shrivastava co-founder",
      "Raghav Shrivastava co founder",
      "Raghav Shrivastava Resflow COO",
      "who is Raghav Shrivastava",
      "Resflow COO",
      "Resflow co-founder",
      "Raghav Shrivastava Next.js",
      "Raghav Shrivastava web development",
    ],
  },
  "harshal-pandav": {
    seoTitle: "Harshal Pandav — UI/UX Designer at Resflow",
    seoDescription:
      "Harshal Pandav is the UI/UX designer at Resflow (resflow.in). He designs interfaces and flows that stay clear on every screen — from salon booking to product sites.",
    headline: "Interfaces that stay clear on every screen.",
    intro: [
      "Harshal Pandav is the UI/UX designer at Resflow. He designs the systems, layouts, and flows clients actually tap — service menus, booking, case-study pages, and product marketing — so the live site does not feel like a leftover template.",
      "His work sits between brand and build: type, spacing, components, and the path from first screen to a call or a booking. Harshal Pandav designs for Next.js and Wix Studio so development does not have to invent the UI twice.",
      "If you looked up Harshal Pandav, Harshal Pandav UI UX, or Resflow designer, this page is his work at the studio.",
    ],
    focus: [
      "UI systems: type, color, components, and spacing",
      "Flows for booking, services, work, and contact",
      "Responsive layouts for phone, tablet, and desktop",
      "Figma that developers can ship from — not a slide deck",
    ],
    work: [
      {
        title: "Brand and UI systems",
        detail:
          "Harshal Pandav turns a logo and a few references into a usable web system — headings, cards, and CTAs that stay consistent from home to contact.",
      },
      {
        title: "Salon and booking UX",
        detail:
          "For Wix Studio salon sites he designs service menus, galleries, and booking paths that work on a phone in a waiting-room thumb session.",
      },
      {
        title: "Product and portfolio layouts",
        detail:
          "On Next.js work he layouts dashboards, case studies, and scroll stories so the content stays readable while motion is still allowed to help.",
      },
    ],
    faqs: [
      {
        question: "Who is Harshal Pandav?",
        answer:
          "Harshal Pandav is the UI/UX designer at Resflow. He designs interfaces and user flows for the studio’s Wix and Next.js websites.",
      },
      {
        question: "What kind of design does Harshal Pandav do?",
        answer:
          "Brand and UI systems, responsive layouts, booking and service flows, and Figma handoff that Resflow engineers can build without guesswork.",
      },
    ],
    keywords: [
      "Harshal Pandav",
      "Harshal Pandav Resflow",
      "Harshal Pandav UI UX",
      "Harshal Pandav UI/UX",
      "Harshal Pandav designer",
      "who is Harshal Pandav",
      "Resflow UI UX",
      "Resflow designer",
      "Harshal Pandav Wix",
    ],
  },
  "amrit-bera": {
    seoTitle: "Amrit Bera — SEO at Resflow",
    seoDescription:
      "Amrit Bera leads SEO at Resflow (resflow.in). He structures sites, metadata, and content so Wix and Next.js websites can be found in search.",
    headline: "Sites that can be found.",
    intro: [
      "Amrit Bera is the SEO lead at Resflow. He makes sure a shipped site is not only fast and designed — it has titles, descriptions, headings, internal links, and structured data that search engines can read.",
      "On Wix he sets SEO fields, alt text, and sitemap habits the client can keep. On Next.js he works with metadata, canonicals, robots, and JSON-LD so pages like this one can rank for a name or a service.",
      "Searches for Amrit Bera, Amrit Bera SEO, or Resflow SEO should resolve to this profile.",
    ],
    focus: [
      "On-page SEO: titles, descriptions, headings, and alt text",
      "Technical SEO: sitemap, robots, canonicals, and schema",
      "Wix SEO setup and Next.js metadata in the same studio",
      "Local and brand search for salons and small businesses",
    ],
    work: [
      {
        title: "Launch SEO, not a later add-on",
        detail:
          "Amrit Bera is in the build before go-live: URL map, title patterns, and what must be in the HTML so Google does not meet an empty shell.",
      },
      {
        title: "Wix Studio SEO",
        detail:
          "He configures Wix titles, descriptions, and collection pages for salons and local brands — including the habits owners need after handover.",
      },
      {
        title: "Next.js and search",
        detail:
          "For custom sites he works with App Router metadata, sitemap.xml, robots.txt, Open Graph, and JSON-LD so service and people pages can index.",
      },
    ],
    faqs: [
      {
        question: "Who is Amrit Bera?",
        answer:
          "Amrit Bera leads SEO at Resflow. He structures content and technical SEO for the studio’s Wix and Next.js websites.",
      },
      {
        question: "What does Amrit Bera do on a Resflow project?",
        answer:
          "He sets metadata, sitemap and robots rules, structured data, and on-page structure so the live site can appear in Google and Bing.",
      },
    ],
    keywords: [
      "Amrit Bera",
      "Amrit Bera Resflow",
      "Amrit Bera SEO",
      "Amrit Bera search engine optimization",
      "who is Amrit Bera",
      "Resflow SEO",
      "Resflow SEO lead",
      "Amrit Bera Wix SEO",
    ],
  },
};

export const teamPages: TeamPage[] = teamGroups.flatMap((group) =>
  group.members.map((member) => {
    const copy = teamCopy[member.slug];
    if (!copy) {
      throw new Error(`Missing team page copy for ${member.slug}`);
    }
    return { ...member, group: group.title, ...copy };
  }),
);

export function getTeamPage(slug: string) {
  return teamPages.find((page) => page.slug === slug);
}
