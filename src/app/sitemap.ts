import type { MetadataRoute } from "next";
import { indexableSeoPaths } from "@/lib/seo-pages";
import { siteUrl } from "@/lib/seo";

/** Update this date when doing a significant content or structure change. */
const SITE_LAST_MODIFIED = new Date("2026-12-11T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  return indexableSeoPaths.map((entry) => ({
    url: `${siteUrl}${entry.path === "/" ? "" : entry.path}`,
    lastModified: SITE_LAST_MODIFIED,
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
  }));
}
