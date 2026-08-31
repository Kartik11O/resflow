export type ModelPartId = "design" | "develop" | "motion" | "launch";

export type ProcessPart = {
  id: ModelPartId;
  label: string;
  hint: string;
  planet: string;
  radius: number;
  size: number;
  startAngle: number;
  orbitSpeed: number;
  axisSpin: number;
  texture: string;
  fallbackColor: string;
  accent: string;
  atmosphere?: string;
  clouds?: string;
  rings?: boolean;
};

export const PARTS: ProcessPart[] = [
  {
    id: "design",
    label: "Design",
    planet: "Venus",
    hint: "Brand systems, UI, and layouts that feel unmistakably yours.",
    radius: 1.5,
    size: 0.19,
    startAngle: 0,
    orbitSpeed: 0.38,
    axisSpin: 0.05,
    texture: "/planets/venus.jpg",
    fallbackColor: "#c9a66b",
    accent: "#e8b84a",
    atmosphere: "#e8c547",
  },
  {
    id: "develop",
    label: "Develop",
    planet: "Earth",
    hint: "React, Next.js, and APIs — fast, scalable, production-ready.",
    radius: 2.0,
    size: 0.22,
    startAngle: Math.PI * 0.5,
    orbitSpeed: 0.3,
    axisSpin: 0.12,
    texture: "/planets/earth.jpg",
    fallbackColor: "#4f8fde",
    accent: "#5eb3ff",
    atmosphere: "#4a9eff",
    clouds: "/planets/earth_clouds.jpg",
  },
  {
    id: "motion",
    label: "Motion",
    planet: "Jupiter",
    hint: "Scroll storytelling and interaction that guides without noise.",
    radius: 2.55,
    size: 0.32,
    startAngle: Math.PI,
    orbitSpeed: 0.18,
    axisSpin: 0.18,
    texture: "/planets/jupiter.jpg",
    fallbackColor: "#c9a882",
    accent: "#d4b896",
    rings: true,
  },
  {
    id: "launch",
    label: "Launch",
    planet: "Mars",
    hint: "Deploy, measure, and iterate — from staging to production.",
    radius: 3.0,
    size: 0.2,
    startAngle: Math.PI * 1.5,
    orbitSpeed: 0.24,
    axisSpin: 0.07,
    texture: "/planets/mars.jpg",
    fallbackColor: "#c14436",
    accent: "#e05a4a",
    atmosphere: "#c14436",
  },
];
