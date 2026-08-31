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
  "bloom-salon": {
    seoTitle: "Bloom Salon — Wix Studio Case Study",
    seoDescription:
      "Wix Studio website for Bloom Salon: online booking, service menus, gallery, and local SEO by Resflow.",
    challenge:
      "A hair salon needed a site clients could book from on their phone — without looking like a generic booking template.",
    approach:
      "We built in Wix Studio with Wix Bookings, a service menu CMS, and a gallery. Local SEO (title, NAP, service pages) was part of the first ship, not a later add-on.",
    outcome:
      "A live booking flow, a brand that photographs well, and pages that can rank for salon + city searches.",
  },
  "lumina-finance": {
    seoTitle: "Lumina Finance — Dashboard Case Study",
    seoDescription:
      "Real-time fintech dashboard by Resflow — dark mode, motion, and a modular React design system.",
    challenge:
      "A finance product needed a dense dashboard that still felt calm and readable after dark.",
    approach:
      "We designed a modular system in React and Tailwind, then added restrained motion so status changes are obvious without noise.",
    outcome:
      "A dark-mode interface teams can extend, with components that stay consistent as new charts land.",
  },
  "arc-studio": {
    seoTitle: "Arc Studio — Next.js Portfolio Case Study",
    seoDescription:
      "Architecture portfolio by Resflow — Next.js, CMS content, and GSAP scroll storytelling.",
    challenge:
      "An architecture practice needed a portfolio that felt cinematic without hiding the work behind a splash.",
    approach:
      "Next.js for SEO-friendly project pages, a CMS for case studies, and GSAP for scroll beats that still leave copy in the HTML.",
    outcome:
      "Project URLs that can rank, plus a homepage sequence that presents the practice on first visit.",
  },
  "pulse-commerce": {
    seoTitle: "Pulse Commerce — Headless Storefront",
    seoDescription:
      "Headless commerce site by Resflow — Next.js, Stripe checkout, inventory sync, and admin tooling.",
    challenge:
      "A retailer wanted a storefront that felt like a brand site, not a default theme, with reliable checkout.",
    approach:
      "Headless Next.js front end, Stripe for payment, and inventory sync so merchandising does not live in two places.",
    outcome:
      "A faster storefront and an admin path that does not require a developer for routine catalog updates.",
  },
  "nova-health": {
    seoTitle: "Nova Health — Patient Booking Case Study",
    seoDescription:
      "Accessible patient booking flow by Resflow — React, Node.js, and HIPAA-conscious architecture.",
    challenge:
      "A clinic needed booking that worked with assistive tech and did not treat health data casually.",
    approach:
      "Accessibility-first UI in React, a Node API, and an architecture that keeps sensitive fields off the marketing stack.",
    outcome:
      "A booking path patients can complete on a phone, with a clearer handoff into the clinic’s ops tools.",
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
