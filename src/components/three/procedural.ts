"use client";

import * as THREE from "three";
import { seeded } from "@/lib/random";

/**
 * Procedural coconut-husk assets — generated in the browser, so no texture or
 * model files are downloaded.
 */

/** The brand's flowing S-curve; husk chips and fibres follow this path. */
export function flowCurve(): THREE.CatmullRomCurve3 {
  return new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(-2.7, -1.1, 0.3),
      new THREE.Vector3(-1.4, 0.55, 0.0),
      new THREE.Vector3(0.0, -0.1, -0.3),
      new THREE.Vector3(1.35, -0.7, 0.0),
      new THREE.Vector3(2.7, 1.1, 0.4),
    ],
    false,
    "catmullrom",
    0.5,
  );
}

/**
 * Coir-fibre texture: dense, slightly wavy streaks in husk browns on a darker
 * base. Used as both colour map and bump map.
 */
export const FIBRE_PALETTES = {
  husk: { base: "#4a3220", tones: ["#74502f", "#8b5e3c", "#5a3d26", "#a8754a", "#3e2a1a", "#c49468", "#dcc09a"] },
  /** Freshly exposed inner fibre — lighter, sandier. */
  cut: { base: "#a07650", tones: ["#c49468", "#dcc09a", "#b48558", "#8b5e3c", "#e6d3b3", "#74502f", "#dcc09a"] },
  /** Hard inner shell with its hairy fibre coat. */
  shell: { base: "#2e1f13", tones: ["#4a3220", "#3e2a1a", "#5a3d26", "#24180f", "#74502f", "#8b5e3c", "#a8754a"] },
} as const;

export function makeFibreTexture(
  size = 256,
  seed = 7,
  palette: { base: string; tones: readonly string[] } = FIBRE_PALETTES.husk,
): THREE.CanvasTexture {
  const rand = seeded(seed);
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = palette.base;
  ctx.fillRect(0, 0, size, size);

  const tones = palette.tones;
  const strands = size * 6;
  for (let i = 0; i < strands; i++) {
    // Short, wavy, loosely aligned fibres crossing at varied angles.
    const x = rand() * size;
    const y = rand() * size;
    const len = size * (0.15 + rand() * 0.45);
    const angle = (rand() - 0.5) * 0.9;
    const dx = Math.cos(angle) * len;
    const dy = Math.sin(angle) * len;
    const wobble = (rand() - 0.5) * 14;
    const tone = tones[Math.floor(rand() * tones.length)];
    ctx.strokeStyle = tone;
    ctx.globalAlpha = tone === tones[tones.length - 1] ? 0.15 + rand() * 0.2 : 0.3 + rand() * 0.5;
    ctx.lineWidth = 0.3 + rand() * 1.2;
    ctx.beginPath();
    ctx.moveTo(x - dx / 2, y - dy / 2);
    ctx.bezierCurveTo(x - dx / 6, y - dy / 6 + wobble, x + dx / 6, y + dy / 6 - wobble, x + dx / 2, y + dy / 2);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = 4;
  return texture;
}

/**
 * One irregular husk-chip shape: a subdivided box softened toward an
 * ellipsoid, lumped with low-frequency noise, ridged like packed fibre and
 * sliced flat on one side like a cut piece. Displacement is a pure function
 * of vertex position, so duplicated seam vertices move together (no cracks).
 */
export function makeChipGeometry(seed: number, detail = 5): THREE.BufferGeometry {
  const rand = seeded(seed);
  const sy = 0.65 + rand() * 0.3;
  const sz = 0.7 + rand() * 0.3;
  const a = rand() * 10;
  const b = rand() * 10;
  const c = rand() * 10;
  const cut = -0.16 - rand() * 0.12;

  const geometry = new THREE.BoxGeometry(1, 1, 1, detail, detail, detail);
  const pos = geometry.attributes.position;
  const v = new THREE.Vector3();
  const round = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    round.copy(v).normalize().multiplyScalar(0.62);
    v.lerp(round, 0.55);

    const lumps =
      Math.sin(v.x * 7 + a) * Math.cos(v.y * 6 + b) * Math.sin(v.z * 8 + c) +
      Math.sin(v.x * 17 + b) * Math.sin(v.y * 15 + c) * 0.35;
    v.multiplyScalar(1 + lumps * 0.16);

    // Fibrous ridges running along the chip's length.
    v.y += Math.sin(v.z * 46 + a) * 0.006;
    v.z += Math.sin(v.y * 52 + b) * 0.005;

    // Flat cut face.
    v.y = Math.max(v.y, cut);

    pos.setXYZ(i, v.x, v.y * sy, v.z * sz);
  }

  geometry.computeVertexNormals();
  return geometry;
}
