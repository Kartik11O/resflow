import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/data";
import { brandLogoPath } from "@/lib/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Resflow — Web Design & Wix Studio",
    short_name: siteConfig.name,
    description: siteConfig.tagline,
    start_url: "/",
    scope: "/",
    id: "/",
    display: "standalone",
    background_color: "#0a0a0a",
    theme_color: "#0a0a0a",
    orientation: "portrait-primary",
    categories: ["business", "design", "development"],
    lang: "en",
    icons: [
      {
        src: brandLogoPath,
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: brandLogoPath,
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
