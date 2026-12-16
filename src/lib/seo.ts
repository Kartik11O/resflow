import type { Metadata } from "next";
import { env } from "@/lib/site-env";

/** Canonical production URL — override with NEXT_PUBLIC_SITE_URL in Vercel env vars. */
export function getSiteUrl(): string {
  return env.siteUrl;
}

export const siteUrl = getSiteUrl();

export const seoKeywords = [
  "Resflow",
  "Resflow studio",
  "Resflow.in",
  "Resflow website",
  "Resflow web design",
  "Resflow Wix",
  "Resflow Next.js",
  "resflow design agency",
  "web design agency",
  "web development studio",
  "custom website development",
  "Next.js development agency",
  "React web development",
  "UI UX design agency",
  "brand and web design",
  "motion design website",
  "interactive web design",
  "portfolio website design",
  "startup website agency",
  "SaaS website development",
  "e-commerce web development",
  "headless commerce development",
  "Vercel deployment",
  "Framer Motion developer",
  "GSAP scroll animation",
  "responsive web design",
  "SEO optimized websites",
  "design system development",
  "remote web design team",
  "digital product studio",
  "landing page design",
  "website redesign agency",
  "Wix website design",
  "Wix website developer",
  "Wix Studio expert",
  "Velo by Wix developer",
  "custom Wix website",
  "Wix SEO setup",
  "Wix eCommerce website",
  "Wix booking website",
  "Wix CMS development",
  "Wix to Next.js migration",
  "hair salon Wix website",
  "booking system development",
  "custom software development",
  "business automation",
  "digital solutions",
  "salon booking software",
  "Aesken web development",
  "website design Germany",
  "Vibhu Shrivastava",
  "Vibhu Shrivastava Resflow",
  "Raghav Shrivastava",
  "Raghav Shrivastava Resflow",
  "Harshal Pandav",
  "Harshal Pandav Resflow",
  "Amrit Bera",
  "Amrit Bera Resflow",
  "Resflow team",
  "Resflow founder",
  "Resflow COO",
] as const;

export const defaultTitle = "Resflow — Official Site | Web Design, Wix & Next.js Studio";
export const defaultDescription =
  "Resflow (resflow.in) — web design, website development, booking systems, and custom software for agencies and brands. See Aesken salon and studio projects we have shipped live.";

export const brandLogoPath = "/logo/resflow-mark-transparent.svg";

export const ogImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Resflow — Official Web Design, Wix & Next.js Studio",
};

function absoluteAsset(path: string) {
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

type PageMetadataOptions = {
  title?: string;
  description?: string;
  path?: string;
  keywords?: string[];
  noIndex?: boolean;
  /** Use a full title that should not get the "| Resflow" template. */
  absoluteTitle?: boolean;
  /** Use only `keywords` — skip the shared studio list. For people pages. */
  replaceKeywords?: boolean;
};

export function createPageMetadata(options: PageMetadataOptions = {}): Metadata {
  const rawTitle = options.title ?? defaultTitle;
  const title = options.absoluteTitle ? { absolute: rawTitle } : rawTitle;
  const description = options.description ?? defaultDescription;
  const path = options.path ?? "/";
  const canonical = `${siteUrl}${path === "/" ? "" : path}`;
  const extra = options.keywords ?? [];
  const keywords = options.replaceKeywords
    ? extra.length > 0
      ? extra
      : [...seoKeywords]
    : [...extra, ...seoKeywords];

  const verification: Metadata["verification"] = {};
  if (env.googleSiteVerification) {
    verification.google = env.googleSiteVerification;
  }
  if (env.bingSiteVerification) {
    verification.other = {
      ...(verification.other as Record<string, string> | undefined),
      "msvalidate.01": env.bingSiteVerification,
    };
  }

  return {
    title,
    description,
    keywords,
    authors: [{ name: "Resflow", url: siteUrl }],
    creator: "Resflow",
    publisher: "Resflow",
    applicationName: "Resflow",
    category: "technology",
    metadataBase: new URL(siteUrl),
    alternates: {
      canonical,
    },
    ...(Object.keys(verification).length > 0 ? { verification } : {}),
    robots: options.noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: canonical,
      siteName: "Resflow",
      title: rawTitle,
      description,
      images: [
        {
          url: absoluteAsset(ogImage.url),
          width: ogImage.width,
          height: ogImage.height,
          alt: ogImage.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: rawTitle,
      description,
      creator: "@resflow",
      site: "@resflow",
      images: [absoluteAsset("/twitter-image")],
    },
    icons: {
      icon: [
        { url: "/icon", sizes: "512x512", type: "image/png" },
        { url: "/icon", sizes: "32x32", type: "image/png" },
      ],
      apple: [{ url: "/apple-icon", sizes: "180x180", type: "image/png" }],
      shortcut: "/icon",
    },
  };
}

export const rootMetadata: Metadata = {
  ...createPageMetadata({
    keywords: [
      "Resflow official website",
      "Resflow India",
      "hire Resflow",
      "Resflow portfolio",
      "Vibhu Shrivastava Resflow",
      "Raghav Shrivastava Resflow",
    ],
  }),
  title: {
    default: defaultTitle,
    template: "%s | Resflow",
  },
  alternates: {
    canonical: siteUrl,
    types: {
      "text/plain": [{ url: `${siteUrl}/llms.txt`, title: "LLMs.txt" }],
    },
  },
  other: {
    "application-name": "Resflow",
    "apple-mobile-web-app-title": "Resflow",
    "ai-content-index": `${siteUrl}/llms.txt`,
  },
};
