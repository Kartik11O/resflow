"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import type { Group, Mesh, Texture } from "three";
import { BackSide, DoubleSide, SRGBColorSpace } from "three";
import { useFrame } from "@react-three/fiber";
import { Stars, useTexture } from "@react-three/drei";
import { gsap } from "@/lib/gsap";
import { useThreeSection, type ModelPartId } from "@/components/three/three-section-context";
import { PARTS } from "@/lib/process-parts";

PARTS.forEach((part) => {
  useTexture.preload(part.texture);
  if (part.clouds) useTexture.preload(part.clouds);
});
useTexture.preload("/planets/sun.jpg");
useTexture.preload("/planets/saturn_ring.png");

const SYSTEM_TILT: [number, number, number] = [0.38, 0.1, 0.04];
const FOCUS_DURATION = 1.05;
const FRONT_ANGLE = Math.PI / 2;

function getShortestAngle(current: number, target: number) {
  let diff = target - current;
  while (diff > Math.PI) diff -= Math.PI * 2;
  while (diff < -Math.PI) diff += Math.PI * 2;
  return current + diff;
}

function OrbitPath({ radius, segments }: { radius: number; segments: number }) {
  return (
    <group>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius, 0.003, 8, segments]} />
        <meshBasicMaterial color="#71717a" transparent opacity={0.22} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius, 0.001, 6, segments]} />
        <meshBasicMaterial color="#a1a1aa" transparent opacity={0.35} />
      </mesh>
    </group>
  );
}

function PlanetAtmosphere({ size, color, segments }: { size: number; color: string; segments: number }) {
  return (
    <mesh scale={1.14}>
      <sphereGeometry args={[size, segments, segments]} />
      <meshBasicMaterial
        color={color}
        transparent
        opacity={0.14}
        depthWrite={false}
        side={BackSide}
      />
    </mesh>
  );
}

function PlanetRings({ size }: { size: number }) {
  const ringMap = useTexture("/planets/saturn_ring.png");

  useEffect(() => {
    ringMap.colorSpace = SRGBColorSpace;
  }, [ringMap]);

  return (
    <mesh rotation={[Math.PI / 2.2, 0.1, 0]}>
      <ringGeometry args={[size * 1.35, size * 2.1, 64]} />
      <meshStandardMaterial
        map={ringMap}
        transparent
        opacity={0.85}
        side={DoubleSide}
        depthWrite={false}
        roughness={0.8}
        metalness={0.1}
      />
    </mesh>
  );
}

function Sun({ segments }: { segments: number }) {
  const core = useRef<Mesh>(null);
  const glowInner = useRef<Mesh>(null);
  const glowOuter = useRef<Mesh>(null);
  const sunMap = useTexture("/planets/sun.jpg");

  useEffect(() => {
    sunMap.colorSpace = SRGBColorSpace;
  }, [sunMap]);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const pulse = 1 + Math.sin(t * 1.2) * 0.03;
    if (glowInner.current) glowInner.current.scale.setScalar(pulse * 1.22);
    if (glowOuter.current) glowOuter.current.scale.setScalar(pulse * 1.55);
    if (core.current) core.current.rotation.y += 0.0015;
  });

  return (
    <group>
      <mesh ref={core}>
        <sphereGeometry args={[0.52, segments, segments]} />
        <meshStandardMaterial
          map={sunMap}
          emissive="#ff9933"
          emissiveIntensity={1}
          emissiveMap={sunMap}
          roughness={0.55}
          metalness={0.05}
        />
      </mesh>

      <mesh ref={glowInner}>
        <sphereGeometry args={[0.62, 32, 32]} />
        <meshBasicMaterial color="#ffaa44" transparent opacity={0.12} depthWrite={false} />
      </mesh>
      <mesh ref={glowOuter}>
        <sphereGeometry args={[0.78, 24, 24]} />
        <meshBasicMaterial color="#ffcc66" transparent opacity={0.04} depthWrite={false} />
      </mesh>

      <pointLight color="#ffd699" intensity={3.2} distance={14} decay={2} />
    </group>
  );
}

function PlanetFallback({
  part,
  active,
  onSelect,
}: {
  part: (typeof PARTS)[0];
  active: boolean;
  onSelect: (id: ModelPartId) => void;
}) {
  const mesh = useRef<Mesh>(null);
  const targetScale = active ? 1.28 : 1;

  useEffect(() => {
    if (!mesh.current) return;
    gsap.to(mesh.current.scale, {
      x: targetScale,
      y: targetScale,
      z: targetScale,
      duration: 0.45,
      ease: "power3.out",
    });
  }, [targetScale]);

  return (
    <mesh
      ref={mesh}
      position={[part.radius, 0, 0]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(part.id);
      }}
    >
      <sphereGeometry args={[part.size, 32, 32]} />
      <meshStandardMaterial color={part.fallbackColor} roughness={0.8} metalness={0.05} />
    </mesh>
  );
}

function TexturedPlanetBody({
  part,
  active,
  onSelect,
  cloudMap,
  segments,
}: {
  part: (typeof PARTS)[0];
  active: boolean;
  onSelect: (id: ModelPartId) => void;
  cloudMap?: Texture;
  segments: number;
}) {
  const body = useRef<Mesh>(null);
  const clouds = useRef<Mesh>(null);
  const targetScale = active ? 1.28 : 1;
  const colorMap = useTexture(part.texture);

  useEffect(() => {
    colorMap.colorSpace = SRGBColorSpace;
    if (cloudMap) cloudMap.colorSpace = SRGBColorSpace;
  }, [colorMap, cloudMap]);

  useEffect(() => {
    if (!body.current) return;
    gsap.to(body.current.scale, {
      x: targetScale,
      y: targetScale,
      z: targetScale,
      duration: 0.45,
      ease: "power3.out",
    });
  }, [targetScale]);

  useFrame((_, delta) => {
    if (body.current) body.current.rotation.y += delta * part.axisSpin;
    if (clouds.current) clouds.current.rotation.y += delta * part.axisSpin * 0.35;
  });

  return (
    <group position={[part.radius, 0, 0]}>
      <mesh
        ref={body}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(part.id);
        }}
        onPointerOver={() => {
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "auto";
        }}
      >
        <sphereGeometry args={[part.size, segments, segments]} />
        <meshStandardMaterial
          map={colorMap}
          roughness={0.95}
          metalness={0.02}
          emissive={active ? part.accent : "#000000"}
          emissiveIntensity={active ? 0.12 : 0}
        />
      </mesh>

      {cloudMap && (
        <mesh ref={clouds} scale={1.008}>
          <sphereGeometry args={[part.size, segments, segments]} />
          <meshStandardMaterial
            map={cloudMap}
            transparent
            opacity={0.45}
            depthWrite={false}
            roughness={1}
            metalness={0}
          />
        </mesh>
      )}

      {part.atmosphere && (
        <PlanetAtmosphere size={part.size} color={part.atmosphere} segments={segments} />
      )}

      {part.rings && <PlanetRings size={part.size} />}

      {active && (
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[part.size * 1.5, part.size * 1.85, 64]} />
          <meshBasicMaterial color={part.accent} transparent opacity={0.55} side={DoubleSide} />
        </mesh>
      )}
    </group>
  );
}

function TexturedPlanet({
  part,
  active,
  onSelect,
  segments,
}: {
  part: (typeof PARTS)[0];
  active: boolean;
  onSelect: (id: ModelPartId) => void;
  segments: number;
}) {
  if (part.clouds) {
    return <EarthPlanet part={part} active={active} onSelect={onSelect} segments={segments} />;
  }

  return (
    <TexturedPlanetBody part={part} active={active} onSelect={onSelect} segments={segments} />
  );
}

function EarthPlanet({
  part,
  active,
  onSelect,
  segments,
}: {
  part: (typeof PARTS)[0];
  active: boolean;
  onSelect: (id: ModelPartId) => void;
  segments: number;
}) {
  const cloudMap = useTexture(part.clouds!);
  return (
    <TexturedPlanetBody
      part={part}
      active={active}
      onSelect={onSelect}
      cloudMap={cloudMap}
      segments={segments}
    />
  );
}

function OrbitingPlanet({
  part,
  active,
  onSelect,
  orbitSegments,
  planetSegments,
}: {
  part: (typeof PARTS)[0];
  active: boolean;
  onSelect: (id: ModelPartId) => void;
  orbitSegments: number;
  planetSegments: number;
}) {
  const pivot = useRef<Group>(null);
  const orbitAngle = useRef(part.startAngle);
  const focusTween = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    if (!active) {
      focusTween.current?.kill();
      focusTween.current = null;
      return;
    }

    const target = getShortestAngle(orbitAngle.current, FRONT_ANGLE);

    focusTween.current?.kill();
    focusTween.current = gsap.to(orbitAngle, {
      current: target,
      duration: FOCUS_DURATION,
      ease: "power3.inOut",
      overwrite: true,
      onUpdate: () => {
        if (pivot.current) pivot.current.rotation.y = orbitAngle.current;
      },
      onComplete: () => {
        focusTween.current = null;
      },
    });
  }, [active]);

  useEffect(() => {
    return () => {
      focusTween.current?.kill();
    };
  }, []);

  useFrame((_, delta) => {
    const isFocusing = focusTween.current?.isActive() ?? false;

    if (!active && !isFocusing) {
      orbitAngle.current += delta * part.orbitSpeed;
    }

    if (pivot.current) {
      pivot.current.rotation.y = orbitAngle.current;
    }
  });

  return (
    <group>
      <OrbitPath radius={part.radius} segments={orbitSegments} />
      <group ref={pivot}>
        <Suspense
          fallback={<PlanetFallback part={part} active={active} onSelect={onSelect} />}
        >
          <TexturedPlanet
            part={part}
            active={active}
            onSelect={onSelect}
            segments={planetSegments}
          />
        </Suspense>
      </group>
    </group>
  );
}

function Starfield({ count }: { count: number }) {
  return (
    <Stars
      radius={80}
      depth={40}
      count={count}
      factor={3.5}
      saturation={0}
      fade
      speed={0.3}
    />
  );
}

function useSceneQuality() {
  const [quality, setQuality] = useState({ stars: 4000, planetSegments: 64, orbitSegments: 160 });

  useEffect(() => {
    const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
    const compact = memory <= 6;
    setQuality({
      stars: compact ? 1800 : 4000,
      planetSegments: compact ? 40 : 64,
      orbitSegments: compact ? 96 : 160,
    });
  }, []);

  return quality;
}

function SolarSystem() {
  const { activePart, setActivePart } = useThreeSection();
  const { stars, planetSegments, orbitSegments } = useSceneQuality();

  return (
    <group rotation={SYSTEM_TILT}>
      <Starfield count={stars} />
      <Suspense fallback={null}>
        <Sun segments={planetSegments} />
      </Suspense>
      {PARTS.map((part) => (
        <OrbitingPlanet
          key={part.id}
          part={part}
          active={activePart === part.id}
          onSelect={(id) => setActivePart(activePart === id ? null : id)}
          orbitSegments={orbitSegments}
          planetSegments={planetSegments}
        />
      ))}
    </group>
  );
}

export function AbstractPortfolioModel() {
  return <SolarSystem />;
}

export { PARTS };
