export const marketingNav = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "Team", href: "/team" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
] as const;

export function servicePath(slug: string) {
  return `/services/${slug}`;
}

export function workPath(slug: string) {
  return `/work/${slug}`;
}

export function teamPath(slug: string) {
  return `/team/${slug}`;
}
