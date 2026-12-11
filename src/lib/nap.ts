import { siteConfig } from "@/lib/data";
import { siteUrl } from "@/lib/seo";

/** Canonical Name / Address / Phone for citations. Keep every public surface identical. */
export const nap = {
  name: siteConfig.name,
  streetAddress: "",
  addressLocality: "New Delhi",
  addressRegion: "Delhi",
  postalCode: "",
  addressCountry: "IN",
  addressCountryName: "India",
  telephone: "" as string,
  email: siteConfig.email,
  url: siteUrl,
  hoursLabel: "Monday–Friday, 10:00–19:00 IST",
  openingHours: "Mo-Fr 10:00-19:00",
} as const;

export function napAddressLine() {
  return [nap.streetAddress, nap.addressLocality, nap.addressRegion, nap.addressCountryName]
    .filter(Boolean)
    .join(", ");
}

/** One-line string to paste into Google Business, Bing Places, and directories. */
export function napCitationText() {
  const lines = [
    `Name: ${nap.name}`,
    `Address: ${napAddressLine()}`,
    nap.telephone ? `Phone: ${nap.telephone}` : null,
    `Email: ${nap.email}`,
    `Website: ${nap.url}`,
  ].filter(Boolean);
  return lines.join("\n");
}

export const napDirectories = [
  {
    name: "Google Business Profile",
    href: "https://business.google.com",
    note: "Create as a service-area business in New Delhi. Hide a street address if you have no public office.",
  },
  {
    name: "Bing Places",
    href: "https://www.bingplaces.com",
    note: "Match Google exactly — same name, city, email, and website.",
  },
  {
    name: "Apple Business Connect",
    href: "https://businessconnect.apple.com",
    note: "Use the same NAP so Maps and Siri do not invent a second listing.",
  },
  {
    name: "Justdial",
    href: "https://www.justdial.com",
    note: "India citation. Category: Website Designing / Web Development.",
  },
  {
    name: "Sulekha",
    href: "https://www.sulekha.com",
    note: "India citation. Same city and email as this site.",
  },
  {
    name: "IndiaMART",
    href: "https://www.indiamart.com",
    note: "Company profile with resflow.in as the official website.",
  },
  {
    name: "Clutch",
    href: "https://clutch.co",
    note: "Agency listing. Location: New Delhi, India.",
  },
  {
    name: "GoodFirms",
    href: "https://www.goodfirms.co",
    note: "Web design / Next.js / Wix categories. Same NAP string.",
  },
  {
    name: "DesignRush",
    href: "https://www.designrush.com",
    note: "Agency directory. Do not change the spelling of Resflow.",
  },
] as const;

export function napPostalAddress() {
  return {
    "@type": "PostalAddress",
    streetAddress: nap.streetAddress || undefined,
    addressLocality: nap.addressLocality,
    addressRegion: nap.addressRegion,
    postalCode: nap.postalCode || undefined,
    addressCountry: nap.addressCountry,
  };
}
