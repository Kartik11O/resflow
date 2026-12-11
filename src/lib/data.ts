export const siteConfig = {
  name: "Resflow",
  role: "Design & Development Studio",
  company: "Resflow",
  companyUrl: "https://resflow.in",
  location: "New Delhi, Delhi, India",
  available: true,
  email: "resflow.design@gmail.com",
  logoPath: "/icon",
  tagline:
    "We build websites that flow — custom Next.js, React, and Wix sites with design, development, SEO, and launch for brands worldwide.",
  social: {
    twitter: "https://twitter.com/resflow",
    linkedin: "https://linkedin.com/company/resflow",
    github: "https://github.com/resflow",
    wix: "https://www.wix.com",
  },
  navLinks: [
    { label: "Work", href: "/work" },
    { label: "Services", href: "/services" },
    { label: "Team", href: "/team" },
    { label: "About", href: "/about" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
  ],
  avatar: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=200&h=200&fit=crop",
};

export type TeamMember = {
  name: string;
  slug: string;
  role: string;
  bio: string;
  image?: string;
};

export const teamGroups: { title: string; members: TeamMember[] }[] = [
  {
    title: "Leadership",
    members: [
      {
        name: "Vibhu Shrivastava",
        slug: "vibhu-shrivastava",
        role: "CEO & Founder",
        bio: "Sets the studio direction and client relationships — from first brief to launch.",
      },
      {
        name: "Raghav Shrivastava",
        slug: "raghav-shrivastava",
        role: "Co-founder & COO",
        bio: "Runs delivery and operations so design, build, and launch stay on track.",
      },
    ],
  },
  {
    title: "Team",
    members: [
      {
        name: "Harshal Pandav",
        slug: "harshal-pandav",
        role: "UI/UX",
        bio: "Designs interfaces and flows that stay clear on every screen.",
      },
      {
        name: "Amrit Bera",
        slug: "amrit-bera",
        role: "SEO",
        bio: "Makes sure Resflow sites can be found — structure, content, and search.",
      },
    ],
  },
];

export const navSections = [
  { id: "hero", label: "Home" },
  { id: "showcase", label: "About" },
  { id: "projects", label: "Work" },
  { id: "model-3d", label: "Process" },
  { id: "skills", label: "Skills" },
  { id: "services", label: "Services" },
  { id: "faq", label: "FAQ" },
  { id: "team", label: "Team" },
  { id: "contact", label: "Contact" },
];

export const stats = [
  { value: "50+", label: "Projects Delivered", sub: "Across web & mobile" },
  { value: "5+", label: "Years Experience", sub: "Building products" },
  { value: "30+", label: "Happy Clients", sub: "Startups & agencies" },
  { value: "100%", label: "Commitment", sub: "To quality & detail" },
];

export const services = [
  {
    id: "design",
    slug: "web-design",
    title: "Brand & UI Design",
    desc: "Visual systems, wireframes, and polished interfaces that feel unmistakably yours.",
    icon: "✦",
    highlights: ["Design systems", "Figma handoff", "Responsive layouts"],
  },
  {
    id: "development",
    slug: "nextjs-development",
    title: "Web Development",
    desc: "Fast, scalable sites built with React, Next.js, and modern tooling — optimized to ship.",
    icon: "🌐",
    highlights: ["Next.js & React", "Performance", "SEO ready"],
  },
  {
    id: "wix",
    slug: "wix-websites",
    title: "Wix Websites",
    desc: "Custom Wix sites you can manage yourself — Wix Studio design, Velo code, CMS, bookings, stores, and SEO setup.",
    icon: "◇",
    highlights: ["Wix Studio", "Velo by Wix", "Wix CMS & SEO"],
  },
  {
    id: "motion",
    slug: "motion-design",
    title: "Motion & Interaction",
    desc: "Scroll storytelling, micro-interactions, and 3D moments that guide users without noise.",
    icon: "◈",
    highlights: ["Framer Motion", "GSAP", "WebGL / R3F"],
  },
  {
    id: "launch",
    slug: "website-launch",
    title: "Launch & Growth",
    desc: "From staging to production on Vercel — analytics, iteration, and post-launch support.",
    icon: "🚀",
    highlights: ["CI/CD", "A/B ready", "Ongoing support"],
  },
];

export const skills = {
  frontend: [
    "JavaScript (ES6+)",
    "React",
    "Next.js",
    "TypeScript",
    "Redux",
    "React Testing Library",
    "Vitest",
    "HTML5",
    "Git/GitHub",
    "NextAuth",
    "Formik",
  ],
  backend: [
    "Node.js",
    "Express.js",
    "Supabase",
    "Firebase",
    "Prisma ORM",
    "REST APIs",
    "PostgreSQL",
    "MongoDB",
    "Stripe Integration",
  ],
  ui: [
    "CSS3/SCSS",
    "Tailwind CSS",
    "Material UI",
    "Framer Motion",
    "GSAP",
    "Bootstrap",
    "Chart.js",
  ],
  wix: [
    "Wix Studio",
    "Wix Editor",
    "Velo by Wix",
    "Wix CMS",
    "Wix Bookings",
    "Wix eCommerce",
    "Wix SEO Wiz",
    "Wix Analytics",
    "Wix Automations",
  ],
};

export const skillMeta = {
  frontend: { icon: "⚡", highlight: "React & Next.js specialist" },
  backend: { icon: "🔧", highlight: "API-first architecture" },
  ui: { icon: "🎨", highlight: "Motion & design systems" },
  wix: { icon: "◇", highlight: "Custom Wix design & Velo development" },
};

export const faqs = [
  {
    question: "What is Resflow?",
    answer:
      "Resflow is a web design and development studio at resflow.in. We build custom Next.js and Wix websites — including Wix Studio, Velo, CMS, bookings, and SEO — for startups, salons, and brands worldwide.",
  },
  {
    question: "Do you build websites on Wix or custom code?",
    answer:
      "Both. We build custom Next.js and React sites for maximum flexibility and performance, and we also design and develop on Wix — including Wix Studio, Velo, CMS, bookings, and e-commerce — when you want an easy-to-manage site with a faster launch.",
  },
  {
    question: "What is included in a Wix website project?",
    answer:
      "Typical Wix projects include custom layout and branding, mobile optimization, CMS setup, contact forms, basic SEO (meta titles, descriptions, sitemap), Velo integrations if needed, and handover training so you can update content yourself.",
  },
  {
    question: "How long does it take to launch a website?",
    answer:
      "Wix sites often launch in 1–3 weeks depending on scope. Custom Next.js builds usually take 3–6 weeks for a marketing site and longer for complex products. We share a timeline after discovery.",
  },
  {
    question: "Do you handle SEO?",
    answer:
      "Yes. Every site includes SEO fundamentals: semantic structure, meta tags, Open Graph, sitemap, robots.txt, structured data (JSON-LD), and performance best practices. We can also help with ongoing SEO strategy.",
  },
  {
    question: "Can you migrate my site from Wix to Next.js (or the other way)?",
    answer:
      "Yes. We migrate Wix sites to custom code when you outgrow the platform, and we move legacy sites onto Wix when you need simpler content management. We plan redirects and SEO carefully to protect rankings.",
  },
  {
    question: "Where is Resflow based and who do you work with?",
    answer:
      "Resflow is based in New Delhi, Delhi, India and works with clients worldwide — startups, small businesses, salons, agencies, and creators. Projects are in English; we collaborate async or live depending on your timezone.",
  },
];

export const songs = [
  {
    title: "Black To Black",
    artist: "Amy Winehouse",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop",
    url: "https://open.spotify.com",
  },
  {
    title: "Feel It Still",
    artist: "Portugal. The Man",
    image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop",
    url: "https://open.spotify.com",
  },
  {
    title: "I Was Never There",
    artist: "The Weeknd",
    image: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=400&h=400&fit=crop",
    url: "https://open.spotify.com",
  },
  {
    title: "Easy on Me",
    artist: "Adele",
    image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=400&fit=crop",
    url: "https://open.spotify.com",
  },
];

export const projects = [
  {
    title: "Bloom Salon",
    slug: "bloom-salon",
    category: "Wix · Beauty",
    desc: "Wix Studio site with online booking, service menus, gallery, and local SEO for a hair salon brand.",
    year: "2025",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&h=500&fit=crop",
    tech: ["Wix Studio", "Wix Bookings", "Velo", "SEO"],
    github: "#",
    demo: "#",
  },
  {
    title: "Lumina Finance",
    slug: "lumina-finance",
    category: "Fintech",
    desc: "Real-time analytics dashboard with dark mode, motion, and a modular design system.",
    year: "2025",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop",
    tech: ["React", "Tailwind CSS", "Framer Motion"],
    github: "#",
    demo: "#",
  },
  {
    title: "Arc Studio",
    slug: "arc-studio",
    category: "Architecture",
    desc: "Portfolio site with scroll-driven storytelling, CMS content, and cinematic transitions.",
    year: "2025",
    image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800&h=500&fit=crop",
    tech: ["Next.js", "TypeScript", "GSAP"],
    github: "#",
    demo: "#",
  },
  {
    title: "Pulse Commerce",
    slug: "pulse-commerce",
    category: "E-commerce",
    desc: "Headless storefront with Stripe checkout, inventory sync, and admin tooling.",
    year: "2024",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=500&fit=crop",
    tech: ["Next.js", "Prisma", "Stripe"],
    github: "#",
    demo: "#",
  },
  {
    title: "Nova Health",
    slug: "nova-health",
    category: "Healthcare",
    desc: "Patient booking flow with accessibility-first UI and HIPAA-conscious architecture.",
    year: "2024",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=500&fit=crop",
    tech: ["React", "Node.js", "PostgreSQL"],
    github: "#",
    demo: "#",
  },
];

export const testimonials = [
  {
    quote:
      "We were losing bookings to Instagram DMs. Resflow rebuilt the salon on Wix Studio with a real service menu, gallery, and online booking. Clients now pick a stylist and time themselves — I stopped chasing messages after the first week.",
    name: "Priya Mehta",
    role: "Owner, Luxe Hair Studio",
    rating: 5,
  },
  {
    quote:
      "I sent a messy Notion brief and a hard date. They shipped a Next.js site that feels like a product, not a brochure. Fast on mobile, easy for my team to update, and they did not disappear after launch.",
    name: "Rohan Desai",
    role: "Founder, Northline Advisory",
    rating: 5,
  },
  {
    quote:
      "Our old site looked like every other architecture studio. Resflow gave us scroll storytelling and case studies that match how we present work in the room. Motion is there, but it never gets in the way of the projects.",
    name: "Ananya Iyer",
    role: "Studio Lead, Form Atelier",
    rating: 5,
  },
  {
    quote:
      "Launch used to mean a last-minute scramble. They handled design, build, and SEO in one pass. Product pages load quickly, search started picking us up within a month, and the storefront actually works on a phone.",
    name: "Daniel Okonkwo",
    role: "Head of Growth, Relic Goods",
    rating: 5,
  },
];
