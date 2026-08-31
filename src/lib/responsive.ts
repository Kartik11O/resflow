/** Shared radius — stages, cards, and pills stay consistent site-wide */
export const radiusStage = "rounded-[2rem]";
export const radiusCard = "rounded-2xl";
export const radiusControl = "rounded-xl";
export const radiusPill = "rounded-full";

export const siteContainer =
  "mx-auto w-full max-w-6xl px-6 lg:px-8 xl:max-w-7xl xl:px-10 2xl:max-w-[80rem]";

export const siteContainerTight =
  "mx-auto w-full max-w-5xl px-6 lg:px-8 xl:max-w-6xl xl:px-10 2xl:max-w-7xl";

/** Align pinned-section chrome with the main content column on ultrawide */
export const siteGutterLeft =
  "left-6 lg:left-8 xl:left-10 2xl:left-[max(2.5rem,calc((100vw-min(100vw,80rem))/2))]";

/** Fixed UI that should sit in the side margin (section nav, back-to-top) */
export const floatingUiRight =
  "right-5 xl:right-8 2xl:right-[max(1.5rem,calc((100vw-min(100vw,80rem))/2+0.5rem))]";

export const sectionNavPosition =
  `fixed top-1/2 z-40 hidden -translate-y-1/2 lg:flex flex-col gap-4 ${floatingUiRight}`;

/** Right padding so pinned sections don't sit under the section nav */
export const sectionNavClearance = "lg:pr-20 xl:pr-24 2xl:pr-32";

/** Cap decorative rings / orbs on very large viewports */
export const showcaseRingOuter =
  "pointer-events-none absolute h-[min(62vmin,560px)] w-[min(62vmin,560px)] rounded-full border border-zinc-800/50";

export const showcaseRingInner =
  "pointer-events-none absolute h-[min(76vmin,680px)] w-[min(76vmin,680px)] rounded-full border border-dashed border-zinc-800/30";
