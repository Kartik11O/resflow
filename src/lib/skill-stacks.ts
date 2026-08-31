import { skills, skillMeta } from "@/lib/data";

export type SkillStackKey = "frontend" | "backend" | "ui" | "wix";

export const SKILL_STACKS = [
  {
    key: "frontend" as const,
    title: "Frontend",
    longTitle: "Frontend Tools",
    items: skills.frontend,
    num: "01",
    desc: "Fast, accessible interfaces.",
    accent: "#5eb3ff",
    mark: "</>",
    highlight: skillMeta.frontend.highlight,
  },
  {
    key: "backend" as const,
    title: "Backend",
    longTitle: "Backend Tools",
    items: skills.backend,
    num: "02",
    desc: "APIs and data that scale.",
    accent: "#a78bfa",
    mark: "{ }",
    highlight: skillMeta.backend.highlight,
  },
  {
    key: "ui" as const,
    title: "Motion",
    longTitle: "UI Libraries",
    items: skills.ui,
    num: "03",
    desc: "Motion, styling, and polish.",
    accent: "#f472b6",
    mark: "~",
    highlight: skillMeta.ui.highlight,
  },
  {
    key: "wix" as const,
    title: "Wix",
    longTitle: "Wix Platform",
    items: skills.wix,
    num: "04",
    desc: "Studio sites, Velo, CMS & bookings.",
    accent: "#34d399",
    mark: "◇",
    highlight: skillMeta.wix.highlight,
  },
] as const;
