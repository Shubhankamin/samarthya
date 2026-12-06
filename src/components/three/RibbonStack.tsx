"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Layered champagne-gold ribbons — an abstract 3D interpretation of the
 * flowing, layered construction of the Samarthya mark (not the logo itself).
 *
 * Each ribbon is a custom strip along a shared S-curve: width tapers to fine
 * tips at both ends, the strip twists gently along its length, and its cross
 * section bows slightly so the metal catches highlights.
 */

type RibbonOptions = {
  layer: number;
  segments: number;
};

const ACROSS = 6; // vertices across the ribbon width

function buildRibbon({ layer, segments }: RibbonOptions): THREE.BufferGeometry {
  const lift = layer * 0.17;
  const depth = -layer * 0.11;
  const phase = layer * 0.06;

  const curve = new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(-2.7, -1.15 + lift * 0.9, 0.35 + depth),
      new THREE.Vector3(-1.45, 0.55 + lift, 0.05 + depth),
      new THREE.Vector3(-0.1 + phase, -0.15 + lift * 1.1, -0.35 + depth),
      new THREE.Vector3(1.3 + phase, -0.75 + lift * 1.05, 0.0 + depth),
      new THREE.Vector3(2.7, 1.1 + lift * 0.8, 0.45 + depth),
    ],
    false,
    "catmullrom",
    0.5,
  );

  const maxWidth = 0.46 - layer * 0.035;
  const twist = 0.9 + layer * 0.08;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const tangent = new THREE.Vector3();
  const side = new THREE.Vector3();
  const normal = new THREE.Vector3();
  const point = new THREE.Vector3();
  const forward = new THREE.Vector3(0, 0, 1);

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    curve.getPointAt(t, point);
    curve.getTangentAt(t, tangent);

    // Width direction: perpendicular to the path in the view plane, then
    // twisted around the tangent so the surface turns through the light.
    side.crossVectors(tangent, forward).normalize();
    side.applyAxisAngle(tangent, twist * (t - 0.5));
    normal.crossVectors(side, tangent).normalize();

    const width = maxWidth * Math.pow(Math.sin(Math.PI * t), 0.75);

    for (let j = 0; j < ACROSS; j++) {
      const s = j / (ACROSS - 1) - 0.5; // -0.5 → 0.5
      const bow = (1 - 4 * s * s) * width * 0.12;
      positions.push(
        point.x + side.x * s * width + normal.x * bow,
        point.y + side.y * s * width + normal.y * bow,
        point.z + side.z * s * width + normal.z * bow,
      );
      uvs.push(t, s + 0.5);
    }
  }

  for (let i = 0; i < segments; i++) {
    for (let j = 0; j < ACROSS - 1; j++) {
      const a = i * ACROSS + j;
      const b = a + ACROSS;
      indices.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

const FRONT = new THREE.Color("#e3c89f");
const BACK = new THREE.Color("#b08d60");

type RibbonStackProps = {
  layers: number;
  segments: number;
  /** Normalised pointer position, -1 → 1 on each axis. */
  pointer: React.RefObject<{ x: number; y: number }>;
  /** 0 → 1 entrance progress, driven by GSAP from outside. */
  entrance: React.RefObject<{ value: number }>;
};

export function RibbonStack({ layers, segments, pointer, entrance }: RibbonStackProps) {
  const group = useRef<THREE.Group>(null);
  const layerRefs = useRef<(THREE.Mesh | null)[]>([]);

  const meshes = useMemo(
    () =>
      Array.from({ length: layers }, (_, layer) => {
        const geometry = buildRibbon({ layer, segments });
        const material = new THREE.MeshPhysicalMaterial({
          color: FRONT.clone().lerp(BACK, layer / Math.max(layers - 1, 1)),
          metalness: 1,
          roughness: 0.3 + layer * 0.025,
          envMapIntensity: 1.5,
          clearcoat: 0.5,
          clearcoatRoughness: 0.25,
          side: THREE.DoubleSide,
        });
        return { geometry, material };
      }),
    [layers, segments],
  );

  // Dispose GPU resources when geometry is rebuilt or unmounted.
  useEffect(
    () => () =>
      meshes.forEach(({ geometry, material }) => {
        geometry.dispose();
        material.dispose();
      }),
    [meshes],
  );

  const smoothed = useRef({ x: 0, y: 0 });

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    const e = entrance.current.value;
    const p = pointer.current;

    // Ease pointer toward target for a weighty, controlled response.
    const k = 1 - Math.pow(0.04, delta);
    smoothed.current.x += (p.x - smoothed.current.x) * k;
    smoothed.current.y += (p.y - smoothed.current.y) * k;

    g.rotation.y = -0.35 + Math.sin(t * 0.16) * 0.22 + smoothed.current.x * 0.28 + (1 - e) * -0.9;
    g.rotation.x = 0.12 + Math.sin(t * 0.12) * 0.06 - smoothed.current.y * 0.14;
    g.rotation.z = -0.08 + Math.sin(t * 0.1) * 0.04;
    g.position.x = 0.2;
    g.position.y = Math.sin(t * 0.45) * 0.06;
    g.scale.setScalar(0.88 + e * 0.12);

    layerRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      mesh.rotation.x = Math.sin(t * 0.32 + i * 0.5) * 0.035;
      mesh.position.z = Math.sin(t * 0.25 + i * 0.7) * 0.03;
    });
  });

  return (
    <group ref={group}>
      {meshes.map(({ geometry, material }, i) => (
        <mesh
          key={i}
          ref={(m) => {
            layerRefs.current[i] = m;
          }}
          geometry={geometry}
          material={material}
        />
      ))}
    </group>
  );
}
