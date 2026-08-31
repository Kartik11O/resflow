"use client";

import Image from "next/image";
import { PARTS, type ModelPartId } from "@/lib/process-parts";

const ORBITS = [
  { radius: "32%", duration: 14, angle: 0 },
  { radius: "42%", duration: 18, angle: 90 },
  { radius: "52%", duration: 22, angle: 180 },
  { radius: "62%", duration: 26, angle: 270 },
] as const;

export function StaticSolarVisual({
  activePart,
  animateOrbits = true,
}: {
  activePart: ModelPartId | null;
  animateOrbits?: boolean;
}) {
  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <div className="relative aspect-square w-full max-w-[min(88vw,380px)]">
        <div className="absolute left-1/2 top-1/2 z-10 h-[22%] w-[22%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full shadow-[0_0_40px_rgba(255,170,60,0.35)]">
          <Image src="/planets/sun.jpg" alt="Sun" fill sizes="120px" className="object-cover" priority />
        </div>

        {PARTS.map((part, i) => {
          const orbit = ORBITS[i];
          const isActive = activePart === part.id;
          const planetSize = part.id === "motion" ? "14%" : "11%";

          return (
            <div
              key={part.id}
              className={`absolute inset-0 ${animateOrbits ? "animate-[spin_var(--dur)_linear_infinite]" : ""}`}
              style={
                animateOrbits
                  ? ({ "--dur": `${orbit.duration}s` } as React.CSSProperties)
                  : { transform: `rotate(${orbit.angle}deg)` }
              }
            >
              <div
                className="absolute left-1/2 top-1/2"
                style={{ transform: `translate(-50%, -50%) translateX(${orbit.radius})` }}
              >
                <div
                  className={`relative overflow-hidden rounded-full border ${
                    isActive
                      ? "scale-125 border-white/40"
                      : "border-zinc-700/60"
                  }`}
                  style={{ width: planetSize, height: planetSize }}
                >
                  <Image
                    src={part.texture}
                    alt={part.planet}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          );
        })}

        {ORBITS.map((orbit, i) => (
          <div
            key={i}
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-zinc-700/30"
            style={{ width: `calc(${orbit.radius} * 2)`, height: `calc(${orbit.radius} * 2)` }}
          />
        ))}
      </div>
    </div>
  );
}
