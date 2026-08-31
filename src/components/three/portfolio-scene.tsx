"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import type { Group } from "three";
import { Canvas, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, PerspectiveCamera } from "@react-three/drei";
import { gsap, registerGsap } from "@/lib/gsap";
import { AbstractPortfolioModel } from "@/components/three/abstract-model";
import { useThreeSection } from "@/components/three/three-section-context";
import { usePerformance } from "@/components/providers/performance-provider";

function GsapScrollDriver() {
  const model = useRef<Group>(null);
  const { camera } = useThree();
  const { container, setScrollProgress } = useThreeSection();
  const scrub = typeof window !== "undefined" && window.innerWidth < 1200 ? 0.8 : 1.4;

  useEffect(() => {
    registerGsap();
    if (!container) return;

    const ctx = gsap.context(() => {
      if (model.current) {
        gsap.fromTo(
          model.current.rotation,
          { y: -0.2, x: 0 },
          {
            y: Math.PI * 0.45,
            x: 0.08,
            ease: "none",
            scrollTrigger: {
              trigger: container,
              start: "top top",
              end: "bottom bottom",
              scrub,
              onUpdate: (self) => setScrollProgress(self.progress),
            },
          },
        );
      }

      gsap.fromTo(
        camera.position,
        { z: 6.5, y: 0.15 },
        {
          z: 5.2,
          y: 0.55,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top top",
            end: "bottom bottom",
            scrub,
          },
        },
      );
    });

    return () => ctx.revert();
  }, [container, camera, setScrollProgress, scrub]);

  return (
    <group ref={model}>
      <AbstractPortfolioModel />
    </group>
  );
}

function Scene() {
  const compact = typeof window !== "undefined" && window.innerWidth < 1200;

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0.5, 7]} fov={36} />
      <ambientLight intensity={0.18} color="#fafafa" />
      <directionalLight position={[4, 6, 5]} intensity={0.9} color="#ffffff" />
      <directionalLight position={[-5, -2, -3]} intensity={0.15} color="#8899bb" />

      <Suspense fallback={null}>
        {!compact && <Environment preset="studio" />}
        <GsapScrollDriver />
        {!compact && (
          <ContactShadows
            position={[0, -2.4, 0]}
            opacity={0.4}
            scale={14}
            blur={2.8}
            far={6}
            color="#000000"
          />
        )}
      </Suspense>
    </>
  );
}

export function PortfolioCanvas() {
  const { setActivePart } = useThreeSection();
  const { tier } = usePerformance();
  const [dpr, setDpr] = useState(1);

  useEffect(() => {
    const w = window.innerWidth;
    const ratio = window.devicePixelRatio || 1;
    if (w < 768) setDpr(1);
    else if (w < 1200) setDpr(Math.min(ratio, 1.25));
    else setDpr(Math.min(ratio, tier === "low" ? 1.25 : 1.5));
  }, [tier]);

  return (
    <Canvas
      className="h-full w-full touch-none"
      dpr={dpr}
      frameloop="always"
      gl={{
        antialias: dpr > 1,
        alpha: true,
        powerPreference: tier === "low" ? "low-power" : "high-performance",
      }}
      onPointerMissed={() => setActivePart(null)}
    >
      <color attach="background" args={["#030308"]} />
      <fog attach="fog" args={["#030308", 10, 22]} />
      <Scene />
    </Canvas>
  );
}
