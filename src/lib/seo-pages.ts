import { projects, services } from "@/lib/data";
import { servicePath, teamPath, workPath } from "@/lib/routes";
import { teamPages } from "@/lib/team-pages";

export type ServicePage = (typeof services)[number] & {
  seoTitle: string;
  seoDescription: string;
  headline: string;
  intro: string;
  audience: string;
  outcomes: string[];
  process: { title: string; detail: string }[];
  faqs: { question: string; answer: string }[];
};

export type ProjectPage = (typeof projects)[number] & {
  seoTitle: string;
  seoDescription: string;
  challenge: string;
  approach: string;
  outcome: string;
};

const serviceCopy: Record<string, Omit<ServicePage, keyof (typeof services)[number]>> = {
  "web-design": {
    seoTitle: "Brand & UI Design",
    seoDescription:
      "Brand systems, UI design, and Figma handoff from Resflow — interfaces that stay consistent from first wireframe to launch.",
    headline: "Brand and UI design that feels like you.",
    intro:
      "We design visual systems, wireframes, and production-ready interfaces for marketing sites and products. The work is built to hand off cleanly — to Next.js, Wix Studio, or your in-house team — without losing the brand in development.",
    audience:
      "Startups, salons, and growing brands that need a distinctive look before (or during) a website build.",
    outcomes: [
      "A usable design system: type, color, components, and spacing",
      "Responsive layouts for mobile, tablet, and desktop",
      "Figma files structured for developers, not just slides",
      "UI that already considers SEO structure: headings, CTAs, and page flow",
    ],
    process: [
      { title: "Discovery", detail: "Brand, audience, and competitor review so the UI has a point of view." },
      { title: "System", detail: "Tokens, type, and core components before we polish individual pages." },
      { title: "Pages", detail: "Key templates — home, services, work, contact — designed for conversion." },
      { title: "Handoff", detail: "Annotated Figma plus a build plan for Next.js or Wix Studio." },
    ],
    faqs: [
      {
        question: "Do you only design, or also build?",
        answer:
          "Both. Design can stand alone, but most clients keep us through development so the live site matches the file.",
      },
      {
        question: "Can you work from an existing brand?",
        answer:
          "Yes. We extend logos and guidelines into a web system, or start from scratch when the brand is still forming.",
      },
    ],
  },
  "nextjs-development": {
    seoTitle: "Next.js & React Development",
    seoDescription:
      "Custom Next.js and React websites from Resflow — fast, SEO-ready marketing sites and products deployed on Vercel.",
    headline: "Next.js sites that are fast enough to rank.",
    intro:
      "We build custom React and Next.js websites when you need performance, flexibility, or a stack you can grow. Every build ships with semantic HTML, metadata, a sitemap, and structured data — not as an afterthought.",
    audience:
      "Founders and teams who have outgrown templates, or who need a marketing site that can become a product.",
    outcomes: [
      "App Router builds on Next.js with TypeScript",
      "Core Web Vitals-minded layouts and image optimization",
      "Indexable pages, Open Graph, JSON-LD, and robots/sitemap",
      "Vercel deploy with preview URLs for every change",
    ],
    process: [
      { title: "Architecture", detail: "Routes, CMS choice, and what must be server-rendered vs client." },
      { title: "Build", detail: "Components, content models, and integrations (forms, Stripe, auth)." },
      { title: "SEO pass", detail: "Titles, canonicals, schema, and internal links before launch." },
      { title: "Ship", detail: "Production on Vercel, analytics, and a short handover." },
    ],
    faqs: [
      {
        question: "When should I choose Next.js over Wix?",
        answer:
          "Choose Next.js for unique UX, heavier integrations, or when SEO and performance are non-negotiable. Choose Wix when you want to edit the site yourself every week.",
      },
      {
        question: "Do you migrate existing sites to Next.js?",
        answer:
          "Yes. We map URLs, set redirects, and keep metadata so rankings are not dropped on move day.",
      },
    ],
  },
  "wix-websites": {
    seoTitle: "Wix Website Design & Velo Development",
    seoDescription:
      "Custom Wix Studio websites from Resflow — Velo, CMS, bookings, stores, and SEO setup you can manage yourself.",
    headline: "Wix sites that do not look like templates.",
    intro:
      "We design and develop on Wix Studio when you want a polished site you can update without a developer. That includes custom layouts, Velo when you need logic, CMS collections, Wix Bookings, stores, and on-page SEO so local and brand searches can find you.",
    audience:
      "Salons, local businesses, and creators who need bookings, galleries, or a store — without a custom codebase.",
    outcomes: [
      "Wix Studio design matched to your brand, not a reused theme",
      "Velo features when forms, filters, or automations need code",
      "CMS, Bookings, or eCommerce configured for your workflow",
      "Meta titles, descriptions, alt text, and sitemap submitted the right way",
    ],
    process: [
      { title: "Scope", detail: "Pages, booking or store needs, and who will edit the site after launch." },
      { title: "Design in Studio", detail: "Custom sections, type, and mobile breakpoints in Wix Studio." },
      { title: "Build", detail: "CMS, Velo, apps, and SEO fields — then a content pass with you." },
      { title: "Handover", detail: "A short training so you can change copy, photos, and services yourself." },
    ],
    faqs: [
      {
        question: "Is a Wix site good for SEO?",
        answer:
          "Yes, if structure and metadata are done properly. We set titles, descriptions, headings, image alt text, and connect Search Console. Wix is not the limiter — thin pages are.",
      },
      {
        question: "What is Velo?",
        answer:
          "Velo is Wix’s code layer. We use it for custom forms, dynamic pages, and logic that the visual editor cannot cover.",
      },
    ],
  },
  "motion-design": {
    seoTitle: "Motion & Interaction Design",
    seoDescription:
      "Scroll storytelling, micro-interactions, and WebGL moments from Resflow — motion that guides, not distracts.",
    headline: "Motion that defends the idea.",
    intro:
      "We add Framer Motion, GSAP, and selective WebGL so pages feel considered. Animation is scoped to story and performance: reduced-motion safe, and never a substitute for clear content.",
    audience:
      "Brands that already have a site (or a build in progress) and want scroll, hover, and 3D moments that still load well.",
    outcomes: [
      "Scroll-linked sections that stay readable on phones",
      "Micro-interactions on CTAs, cards, and navigation",
      "Optional 3D / R3F scenes that unmount when not needed",
      "Respect for prefers-reduced-motion",
    ],
    process: [
      { title: "Storyboard", detail: "Which beats need motion — and which should stay still." },
      { title: "Prototype", detail: "A short motion pass in the real stack, not a separate After Effects reel." },
      { title: "Integrate", detail: "Wire to scroll, pin, or click without blocking LCP." },
      { title: "Tune", detail: "Timing, mobile fallbacks, and a reduced-motion path." },
    ],
    faqs: [
      {
        question: "Will animation hurt SEO?",
        answer:
          "Not if content is in the HTML and not locked behind a canvas. We keep text crawlable and load heavy 3D only when the visitor asks for it.",
      },
    ],
  },
  "website-launch": {
    seoTitle: "Website Launch & Growth",
    seoDescription:
      "Ship on Vercel or Wix with Resflow — analytics, redirects, SEO checks, and post-launch support after go-live.",
    headline: "Launch is a checklist, not a hope.",
    intro:
      "We take sites from staging to production: domains, redirects, analytics, Search Console, and a first-week watch. After launch we stay on for iteration so the site does not freeze on day one.",
    audience:
      "Teams who have a nearly-ready site — or a redesign — and need a clean cutover without broken links.",
    outcomes: [
      "Production deploy on Vercel or Wix, with a rollback path",
      "301 map for renamed URLs and old domains",
      "Analytics and conversion events you can actually read",
      "A short post-launch window for copy and SEO fixes",
    ],
    process: [
      { title: "Preflight", detail: "Broken links, metadata, forms, and mobile pass." },
      { title: "Cutover", detail: "DNS, SSL, redirects, and sitemap ping." },
      { title: "Measure", detail: "Analytics, Search Console, and a baseline of key URLs." },
      { title: "Iterate", detail: "The first changes based on real traffic, not guesses." },
    ],
    faqs: [
      {
        question: "Do you stay on after launch?",
        answer:
          "Yes. Retainers cover small updates, SEO tweaks, and performance checks. We also do fixed-scope launch-only projects.",
      },
    ],
  },
};

const projectCopy: Record<string, Omit<ProjectPage, keyof (typeof projects)[number]>> = {
  "eva-kraus-masterstylist": {
    seoTitle: "Eva Kraus Masterstylist — Salon Website & Booking",
    seoDescription:
      "Resflow delivered website design, booking system development, and SEO for Eva Kraus Masterstylist (Aesken client) in Erlangen.",
    challenge:
      "A master stylist needed a professional web presence where clients could browse services and book online without a patchwork of links.",
    approach:
      "We combined website development on Wix Studio with booking flows, service landing pages, and on-page SEO so local search could find each treatment.",
    outcome:
      "A live salon site with scheduling built in — a digital solution the team can run day to day without developer help.",
  },
  "beauty-atelier-adelsdorf": {
    seoTitle: "Beauty Atelier Adelsdorf — Beauty Salon Website",
    seoDescription:
      "Web design and booking software for Beauty Atelier Adelsdorf — delivered by Resflow for Aesken agency clients.",
    challenge:
      "The atelier needed a site that matched its brand and let guests book treatments without phone tag.",
    approach:
      "Web design focused on photography and services, plus booking system development tied to the salon’s real availability.",
    outcome:
      "A cohesive beauty website with appointments online and room to grow content as services change.",
  },
  "aesthetics-hoechstadt": {
    seoTitle: "Aesthetics Höchstadt — Custom Booking Application",
    seoDescription:
      "Custom software development and booking application for Aesthetics Höchstadt — business automation by Resflow for Aesken.",
    challenge:
      "Standard widgets were not enough — the salon needed a booking experience shaped around its aesthetics treatments and workflow.",
    approach:
      "Custom booking application development with business automation: scheduling logic, service structure, and a site that supports the app.",
    outcome:
      "A tailored booking system and website that work together as one digital solution for staff and clients.",
  },
  raykey: {
    seoTitle: "Raykey — Website Design & Development",
    seoDescription:
      "Website design and development for Raykey by Resflow — SEO-ready pages delivered for an Aesken agency client.",
    challenge:
      "Raykey needed a site that explained the offer clearly and loaded well on mobile — not a generic one-pager.",
    approach:
      "Structured web design, semantic page hierarchy, and website development with metadata and performance in scope from day one.",
    outcome:
      "A published brand site that supports marketing and search without a separate “SEO phase” after launch.",
  },
  "oro-video": {
    seoTitle: "ORO Video — Wix Studio Website",
    seoDescription:
      "Wix Studio website design for ORO Video — visual storytelling and CMS pages by Resflow (Aesken client work).",
    challenge:
      "A video production brand needed a site that felt cinematic but stayed easy for the team to update.",
    approach:
      "Website design in Wix Studio: layout, typography, and showreel-friendly sections with a CMS the client owns.",
    outcome:
      "A polished digital showcase that matches the quality of the work on screen.",
  },
  kuhnlegold: {
    seoTitle: "Kuhnle Gold — Jewellery Brand Website",
    seoDescription:
      "Website development for Kuhnle Gold — premium web design and digital presence by Resflow for Aesken.",
    challenge:
      "A gold and jewellery brand needed trust, clarity, and a premium feel on every device.",
    approach:
      "Web design with careful hierarchy, photography-led sections, and website development tuned for speed and SEO basics.",
    outcome:
      "A live site that presents the collection with the same care as the in-store experience.",
  },
  "cycleique-studio": {
    seoTitle: "Cycleique Studio — Fitness Brand Website",
    seoDescription:
      "Website design and development for Cycleique cycling studio — digital solutions and SEO by Resflow (Aesken).",
    challenge:
      "A studio brand needed classes, pricing, and story in one place — inviting for newcomers, clear for members.",
    approach:
      "Full website development with brand-led web design, structured service pages, and hooks for future automation.",
    outcome:
      "A studio site that supports discovery and bookings and can grow with new classes and locations.",
  },
};

export const servicePages: ServicePage[] = services.map((service) => {
  const copy = serviceCopy[service.slug];
  if (!copy) {
    throw new Error(`Missing SEO copy for service ${service.slug}`);
  }
  return { ...service, ...copy };
});

export const projectPages: ProjectPage[] = projects.map((project) => {
  const copy = projectCopy[project.slug];
  if (!copy) {
    throw new Error(`Missing SEO copy for project ${project.slug}`);
  }
  return { ...project, ...copy };
});

export function getServicePage(slug: string) {
  return servicePages.find((page) => page.slug === slug);
}

export function getProjectPage(slug: string) {
  return projectPages.find((page) => page.slug === slug);
}

export const indexableSeoPaths = [
  { path: "/", priority: 1, changeFrequency: "weekly" as const },
  { path: "/services", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/work", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/about", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/team", priority: 0.85, changeFrequency: "monthly" as const },
  { path: "/faq", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/contact", priority: 0.8, changeFrequency: "monthly" as const },
  ...teamPages.map((page) => ({
    path: teamPath(page.slug),
    priority: 0.8,
    changeFrequency: "monthly" as const,
  })),
  ...servicePages.map((page) => ({
    path: servicePath(page.slug),
    priority: 0.85,
    changeFrequency: "monthly" as const,
  })),
  ...projectPages.map((page) => ({
    path: workPath(page.slug),
    priority: 0.7,
    changeFrequency: "yearly" as const,
  })),
  { path: "/llms.txt", priority: 0.5, changeFrequency: "monthly" as const },
  { path: "/llms-full.txt", priority: 0.4, changeFrequency: "monthly" as const },
];
