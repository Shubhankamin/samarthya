"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { seeded } from "@/lib/random";
import { flowCurve } from "./procedural";

/**
 * Fine coir strands weaving loosely through the chip cluster, following the
 * same S-curve. Thin tubes in dry-fibre tones.
 */

type FibreStrandsProps = {
  count: number;
  segments: number;
  entrance: React.RefObject<{ value: number }>;
};

export function FibreStrands({ count, segments, entrance }: FibreStrandsProps) {
  const group = useRef<THREE.Group>(null);

  const strands = useMemo(() => {
    const rand = seeded(1234);
    const base = flowCurve();
    const tones = ["#dcc09a", "#c49468", "#a8754a"];

    return Array.from({ length: count }, (_, i) => {
      const points = Array.from({ length: 9 }, (_, j) => {
        const t = j / 8;
        const swell = Math.sin(Math.PI * t);
        return base
          .getPointAt(t)
          .add(
            new THREE.Vector3(
              (rand() - 0.5) * 0.2,
              (rand() - 0.5) * 1.1 * swell,
              (rand() - 0.5) * 1.1 * swell,
            ),
          );
      });
      const curve = new THREE.CatmullRomCurve3(points);
      const geometry = new THREE.TubeGeometry(curve, segments, 0.0025 + rand() * 0.004, 3, false);
      const material = new THREE.MeshStandardMaterial({
        color: tones[i % tones.length],
        roughness: 0.75,
        transparent: true,
        opacity: 0,
      });
      return { geometry, material, phase: rand() * Math.PI * 2 };
    });
  }, [count, segments]);

  useEffect(
    () => () =>
      strands.forEach(({ geometry, material }) => {
        geometry.dispose();
        material.dispose();
      }),
    [strands],
  );

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    const e = entrance.current.value;
    strands.forEach(({ material }, i) => {
      material.opacity = THREE.MathUtils.clamp(e * 1.4 - 0.3, 0, 1) * (0.25 + (i % 3) * 0.12);
    });
    if (group.current) group.current.rotation.x = Math.sin(time * 0.2) * 0.03;
  });

  return (
    <group ref={group}>
      {strands.map(({ geometry, material }, i) => (
        <mesh key={i} geometry={geometry} material={material} />
      ))}
    </group>
  );
}
