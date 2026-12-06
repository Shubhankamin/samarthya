"use client";

import * as THREE from "three";

/**
 * Procedural coconut for the hero story: a husk split into two halves (each
 * with outer skin, inner cavity wall and a cut fibre rim), and the hard
 * inner shell with its three "eyes". All dimensions in scene units.
 */

export const HUSK = {
  /** Vertical stretch of the husk oval. */
  sy: 1.12,
  /** Inner cavity radius as a fraction of the outer ellipsoid. */
  inner: 0.8,
};

const ellipsoid = (d: THREE.Vector3, sy: number) =>
  1 / Math.sqrt(d.x * d.x + (d.y / sy) * (d.y / sy) + d.z * d.z);

/** Outer husk radius along unit direction `d`: oval, pointed tip, 3 ridges. */
export function huskRadius(d: THREE.Vector3): number {
  // Pointed tip at the top, blunt stem end at the bottom.
  const tip = d.y > 0 ? 1 + 0.2 * Math.pow(d.y, 5) : 1 - 0.04 * Math.pow(-d.y, 4);
  // Three longitudinal ridges, the classic coconut cross-section.
  const ridge = 1 + 0.06 * Math.cos(3 * Math.atan2(d.z, d.x)) * (1 - d.y * d.y);
  // Uneven, fibrous surface.
  const lumps =
    1 +
    0.018 * Math.sin(d.x * 11 + d.y * 3) * Math.sin(d.z * 9 - d.y * 5) +
    0.01 * Math.sin(d.y * 37 + d.x * 7) * Math.sin(d.z * 29);
  return ellipsoid(d, HUSK.sy) * tip * ridge * lumps;
}

function innerRadius(d: THREE.Vector3): number {
  return ellipsoid(d, HUSK.sy) * HUSK.inner;
}

/** Unit direction for latitude θ (0 top → π bottom) and longitude v. */
function direction(theta: number, v: number, out: THREE.Vector3) {
  return out.set(Math.cos(v) * Math.sin(theta), Math.cos(theta), Math.sin(v) * Math.sin(theta));
}

/**
 * One husk half (side 1 = right, x ≥ 0; side -1 = left). Geometry groups:
 * 0 = outer skin, 1 = inner cavity, 2 = cut rim (the thick fibre layer).
 * Parts use separate vertices so each keeps crisp normals.
 */
export function buildHuskHalf(side: 1 | -1, rows = 48, cols = 28): THREE.BufferGeometry {
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  const geometry = new THREE.BufferGeometry();
  const d = new THREE.Vector3();
  const v0 = side === 1 ? -Math.PI / 2 : Math.PI / 2;

  const surface = (radius: (d: THREE.Vector3) => number, flip: boolean, group: number) => {
    const base = positions.length / 3;
    const start = indices.length;
    for (let i = 0; i <= rows; i++) {
      const theta = (i / rows) * Math.PI;
      for (let j = 0; j <= cols; j++) {
        direction(theta, v0 + (j / cols) * Math.PI, d);
        const r = radius(d);
        positions.push(d.x * r, d.y * r, d.z * r);
        uvs.push(i / rows, j / cols); // fibres run along the meridians
      }
    }
    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < cols; j++) {
        const a = base + i * (cols + 1) + j;
        const b = a + cols + 1;
        if (flip) indices.push(a, a + 1, b, b, a + 1, b + 1);
        else indices.push(a, b, a + 1, b, b + 1, a + 1);
      }
    }
    geometry.addGroup(start, indices.length - start, group);
  };

  surface(huskRadius, false, 0);
  surface(innerRadius, true, 1);

  // Cut rim: a strip between outer and inner surface along both cut meridians.
  const start = indices.length;
  for (const edge of [0, 1]) {
    const v = v0 + edge * Math.PI;
    const base = positions.length / 3;
    for (let i = 0; i <= rows; i++) {
      direction((i / rows) * Math.PI, v, d);
      const ro = huskRadius(d);
      const ri = innerRadius(d);
      positions.push(d.x * ro, d.y * ro, d.z * ro, d.x * ri, d.y * ri, d.z * ri);
      uvs.push(i / rows, 0, i / rows, 0.25);
    }
    for (let i = 0; i < rows; i++) {
      const a = base + i * 2;
      indices.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
    }
  }
  geometry.addGroup(start, indices.length - start, 2);

  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

/** Hard inner shell: slightly oval, gently lumpy. */
export function buildShell(radius = 0.74, detail = 40): THREE.BufferGeometry {
  const geometry = new THREE.SphereGeometry(radius, detail, Math.round(detail * 0.75));
  const pos = geometry.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const n = 1 + Math.sin(v.x * 9) * Math.sin(v.y * 7) * Math.sin(v.z * 8) * 0.025;
    pos.setXYZ(i, v.x * n, v.y * n * 1.08, v.z * n);
  }
  geometry.computeVertexNormals();
  return geometry;
}

/** Positions of the shell's three germination pores ("eyes"), near the base. */
export function shellEyes(radius = 0.74): THREE.Vector3[] {
  return [0, 1, 2].map((k) => {
    const a = (k / 3) * Math.PI * 2 + 0.4;
    const theta = 0.32; // angle from the pole
    return new THREE.Vector3(
      Math.sin(theta) * Math.cos(a),
      -Math.cos(theta) * 1.08,
      Math.sin(theta) * Math.sin(a),
    ).multiplyScalar(radius * 1.01);
  });
}

/**
 * Transform of a husk half for split progress `s` (0 closed → 1 open) and
 * husk-stage progress `h` (halves turn to present their fibre faces).
 */
export function halfTransform(side: 1 | -1, s: number, h: number, out: THREE.Object3D) {
  out.position.set(side * (1.3 * s - 0.2 * h), 0.05 * h, 0.35 * s);
  out.rotation.set(0.18 * h, side * (0.95 * s + 0.45 * h), side * -0.08 * h);
}

/** A random point on a husk half's outer surface, in that half's local space. */
export function pointOnHalf(side: 1 | -1, rand: () => number, out: THREE.Vector3) {
  const theta = 0.25 + rand() * (Math.PI - 0.5);
  const v = (side === 1 ? -Math.PI / 2 : Math.PI / 2) + rand() * Math.PI;
  direction(theta, v, out);
  return out.multiplyScalar(huskRadius(out) * (0.86 + rand() * 0.12));
}
