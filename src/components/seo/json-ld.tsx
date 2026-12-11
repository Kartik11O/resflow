import { faqs, services, siteConfig, teamGroups, testimonials } from "@/lib/data";
import { nap, napPostalAddress } from "@/lib/nap";
import { projectPages, servicePages } from "@/lib/seo-pages";
import { marketingNav, servicePath, teamPath, workPath } from "@/lib/routes";
import { brandLogoPath, siteUrl } from "@/lib/seo";
import { getTeamPage, teamPages } from "@/lib/team-pages";

const logoUrl = `${siteUrl}${brandLogoPath}`;

function JsonLdScript({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function organizationNode() {
  return {
    "@type": ["Organization", "ProfessionalService"],
    "@id": `${siteUrl}/#organization`,
    name: siteConfig.name,
    legalName: siteConfig.name,
    alternateName: ["Resflow Studio", "Resflow.in", "Resflow Web Design"],
    url: siteUrl,
    logo: {
      "@type": "ImageObject",
      "@id": `${siteUrl}/#logo`,
      url: logoUrl,
      contentUrl: logoUrl,
      width: 512,
      height: 512,
      caption: "Resflow logo",
    },
    image: {
      "@type": "ImageObject",
      url: `${siteUrl}/opengraph-image`,
      width: 1200,
      height: 630,
    },
    description: siteConfig.tagline,
    email: nap.email,
    telephone: nap.telephone || undefined,
    address: napPostalAddress(),
    areaServed: [
      { "@type": "City", name: "New Delhi" },
      { "@type": "Country", name: "India" },
      "Worldwide",
    ],
    openingHours: nap.openingHours,
    brand: {
      "@type": "Brand",
      name: siteConfig.name,
      logo: { "@id": `${siteUrl}/#logo` },
      url: siteUrl,
    },
    serviceType: [
      "Web Design",
      "Web Development",
      "Wix Website Design",
      "Wix Velo Development",
      "UI/UX Design",
      "Motion Design",
      "Next.js Development",
      "SEO Services",
    ],
    knowsAbout: [
      "Resflow",
      "React",
      "Next.js",
      "TypeScript",
      "Wix Studio",
      "Velo by Wix",
      "SEO",
      "Vercel",
      "Vibhu Shrivastava",
      "Raghav Shrivastava",
      "Harshal Pandav",
      "Amrit Bera",
    ],
    founder: teamGroups
      .find((group) => group.title === "Leadership")
      ?.members.map((member) => ({
        "@type": "Person",
        name: member.name,
        jobTitle: member.role,
        description: member.bio,
        worksFor: { "@id": `${siteUrl}/#organization` },
        url: `${siteUrl}${teamPath(member.slug)}`,
      })),
    employee: teamGroups.flatMap((group) =>
      group.members.map((member) => ({
        "@type": "Person",
        name: member.name,
        jobTitle: member.role,
        description: member.bio,
        worksFor: { "@id": `${siteUrl}/#organization` },
        url: `${siteUrl}${teamPath(member.slug)}`,
      })),
    ),
    sameAs: [
      siteConfig.social.linkedin,
      siteConfig.social.github,
      siteConfig.social.twitter,
      siteConfig.social.wix,
    ].filter(Boolean),
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: nap.email,
      telephone: nap.telephone || undefined,
      url: `${siteUrl}/contact`,
      areaServed: ["IN", "Worldwide"],
      availableLanguage: ["English", "Hindi"],
    },
  };
}

export function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: siteConfig.name,
    alternateName: "Resflow.in",
    url: siteUrl,
    description: siteConfig.tagline,
    publisher: { "@id": `${siteUrl}/#organization` },
    inLanguage: "en-US",
    significantLink: [
      `${siteUrl}/about`,
      `${siteUrl}/services`,
      `${siteUrl}/work`,
      `${siteUrl}/team`,
      `${siteUrl}/faq`,
      `${siteUrl}/contact`,
      `${siteUrl}/llms.txt`,
    ],
  };
}

/** Signals the primary nav pages to Google as sitelink candidates. */
export function siteNavigationSchema() {
  return {
    "@type": "ItemList",
    name: "Main Navigation",
    description: "Primary pages of the Resflow website",
    itemListElement: marketingNav.map((item, index) => ({
      "@type": "SiteNavigationElement",
      position: index + 1,
      name: item.label,
      url: `${siteUrl}${item.href}`,
    })),
  };
}

export function breadcrumbNode(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteUrl}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function SiteJsonLd() {
  return (
    <JsonLdScript
      data={{
        "@context": "https://schema.org",
        "@graph": [organizationNode(), websiteNode(), siteNavigationSchema()],
      }}
    />
  );
}

export function HomeJsonLd() {
  return (
    <JsonLdScript
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebPage",
            "@id": `${siteUrl}/#webpage`,
            url: siteUrl,
            name: "Resflow — Official Site | Web Design, Wix & Next.js Studio",
            description: siteConfig.tagline,
            isPartOf: { "@id": `${siteUrl}/#website` },
            about: { "@id": `${siteUrl}/#organization` },
            primaryImageOfPage: {
              "@type": "ImageObject",
              url: `${siteUrl}/opengraph-image`,
            },
            inLanguage: "en-US",
          },
          {
            "@type": "ItemList",
            name: "Resflow Services",
            itemListElement: services.map((service, index) => ({
              "@type": "ListItem",
              position: index + 1,
              url: `${siteUrl}${servicePath(service.slug)}`,
              item: {
                "@type": "Service",
                name: service.title,
                description: service.desc,
                url: `${siteUrl}${servicePath(service.slug)}`,
                provider: { "@id": `${siteUrl}/#organization` },
                areaServed: "Worldwide",
              },
            })),
          },
          {
            "@type": "FAQPage",
            "@id": `${siteUrl}/faq#faq`,
            mainEntity: faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: { "@type": "Answer", text: faq.answer },
            })),
          },
          {
            "@type": "Organization",
            "@id": `${siteUrl}/#reviews`,
            name: siteConfig.name,
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "5",
              reviewCount: String(testimonials.length),
              bestRating: "5",
              worstRating: "1",
            },
            review: testimonials.map((t) => ({
              "@type": "Review",
              author: { "@type": "Person", name: t.name },
              reviewRating: {
                "@type": "Rating",
                ratingValue: String(t.rating),
                bestRating: "5",
              },
              reviewBody: t.quote,
            })),
          },
          breadcrumbNode([{ name: "Resflow", path: "/" }]),
        ],
      }}
    />
  );
}

export function PageJsonLd({
  path,
  name,
  description,
  type = "WebPage",
  extras = [],
  crumbs,
}: {
  path: string;
  name: string;
  description: string;
  type?: string;
  extras?: Record<string, unknown>[];
  crumbs: { name: string; path: string }[];
}) {
  const url = `${siteUrl}${path}`;
  return (
    <JsonLdScript
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": type,
            "@id": `${url}#webpage`,
            url,
            name,
            description,
            isPartOf: { "@id": `${siteUrl}/#website` },
            about: { "@id": `${siteUrl}/#organization` },
            inLanguage: "en-US",
          },
          breadcrumbNode(crumbs),
          ...extras,
        ],
      }}
    />
  );
}

export function serviceSchema(slug: string) {
  const page = servicePages.find((item) => item.slug === slug);
  if (!page) return {};
  return {
    "@type": "Service",
    name: page.title,
    description: page.seoDescription,
    url: `${siteUrl}${servicePath(page.slug)}`,
    provider: { "@id": `${siteUrl}/#organization` },
    areaServed: "Worldwide",
    serviceType: page.title,
  };
}

export function projectSchema(slug: string) {
  const page = projectPages.find((item) => item.slug === slug);
  if (!page) return {};
  return {
    "@type": "CreativeWork",
    name: page.title,
    description: page.seoDescription,
    url: `${siteUrl}${workPath(page.slug)}`,
    dateCreated: page.year,
    genre: page.category,
    keywords: page.tech.join(", "),
    creator: { "@id": `${siteUrl}/#organization` },
    image: page.image,
  };
}

export function personSchema(slug: string) {
  const page = getTeamPage(slug);
  if (!page) return {};
  return {
    "@type": "Person",
    "@id": `${siteUrl}${teamPath(page.slug)}#person`,
    name: page.name,
    jobTitle: page.role,
    description: page.seoDescription,
    url: `${siteUrl}${teamPath(page.slug)}`,
    worksFor: { "@id": `${siteUrl}/#organization` },
    affiliation: { "@id": `${siteUrl}/#organization` },
    knowsAbout: page.keywords,
    mainEntityOfPage: `${siteUrl}${teamPath(page.slug)}`,
  };
}

export function teamListSchema() {
  return {
    "@type": "ItemList",
    name: "Resflow Team",
    itemListElement: teamPages.map((person, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${siteUrl}${teamPath(person.slug)}`,
      name: person.name,
    })),
  };
}
