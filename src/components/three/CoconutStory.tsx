"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { seeded } from "@/lib/random";
import { BEATS, storyProgress } from "@/lib/storyProgress";
import { buildHuskHalf, buildShell, halfTransform, pointOnHalf, shellEyes } from "./coconut";
import { FibreStrands } from "./FibreStrands";
import { FIBRE_PALETTES, flowCurve, makeChipGeometry, makeFibreTexture } from "./procedural";

/**
 * The hero story, driven entirely by scroll progress (storyProgress):
 *   whole coconut → husk splits open → shell drops away, revealing the fibre
 *   layer → husk breaks into Coco Husk Chips that flow along the brand curve.
 * Progress is eased toward the scroll value each frame for a weighty feel.
 */

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const seg = (p: number, [a, b]: readonly [number, number]) => clamp01((p - a) / (b - a));
const smooth = (x: number) => x * x * (3 - 2 * x);
const lerp = THREE.MathUtils.lerp;

const CHIP_VARIANTS = 4;
const TINTS = ["#f2e6d6", "#d9c4a8", "#bfa385", "#a08468", "#e8d2b4"].map((c) => new THREE.Color(c));

// Per-frame scratch objects (module scope: no allocation, lint-safe).
const tmpObj = new THREE.Object3D();
const tmpMat = new THREE.Matrix4();
const tmpQ = new THREE.Quaternion();
const spinQ = new THREE.Quaternion();
const tmpP = new THREE.Vector3();
const tmpS = new THREE.Vector3();

type Chip = {
  variant: number;
  slot: number;
  order: number;
  start: THREE.Vector3;
  end: THREE.Vector3;
  scale: number;
  rotation: THREE.Quaternion;
  axis: THREE.Vector3;
  speed: number;
  phase: number;
};

type Props = {
  lite: boolean;
  pointer: React.RefObject<{ x: number; y: number }>;
  entrance: React.RefObject<{ value: number }>;
};

export function CoconutStory({ lite, pointer, entrance }: Props) {
  const root = useRef<THREE.Group>(null);
  const halves = useRef<(THREE.Mesh | null)[]>([]);
  const shell = useRef<THREE.Group>(null);
  const chipMeshes = useRef<(THREE.InstancedMesh | null)[]>([]);
  const sparkles = useRef<THREE.Group>(null);
  const strandFade = useRef({ value: 0 });
  const smoothed = useRef({ p: 0, x: 0, y: 0 });

  // ── Assets ─────────────────────────────────────────────────────────
  const assets = useMemo(() => {
    const huskTex = makeFibreTexture(lite ? 256 : 512, 7, FIBRE_PALETTES.husk);
    huskTex.repeat.set(1, 3);
    const cutTex = makeFibreTexture(256, 11, FIBRE_PALETTES.cut);
    cutTex.repeat.set(1, 3);
    const shellTex = makeFibreTexture(256, 5, FIBRE_PALETTES.shell);
    shellTex.repeat.set(2, 2);

    const outer = new THREE.MeshStandardMaterial({ map: huskTex, bumpMap: huskTex, bumpScale: 7, roughness: 0.96, color: "#b49474", side: THREE.DoubleSide });
    const inner = new THREE.MeshStandardMaterial({ map: cutTex, bumpMap: cutTex, bumpScale: 5, roughness: 0.95, side: THREE.DoubleSide });
    const rim = new THREE.MeshStandardMaterial({ map: cutTex, bumpMap: cutTex, bumpScale: 5, roughness: 0.95, side: THREE.DoubleSide, color: "#f0dcc0" });
    const halfMaterials = [outer, inner, rim];

    const shellMat = new THREE.MeshStandardMaterial({ map: shellTex, bumpMap: shellTex, bumpScale: 3, roughness: 0.85 });
    const eyeMat = new THREE.MeshStandardMaterial({ color: "#1a110a", roughness: 0.7 });
    const eyeGeo = new THREE.SphereGeometry(0.055, 12, 8);

    const segs = lite ? { rows: 36, cols: 20 } : { rows: 64, cols: 36 };
    const halfGeos = [buildHuskHalf(1, segs.rows, segs.cols), buildHuskHalf(-1, segs.rows, segs.cols)];
    const shellGeo = buildShell(0.74, lite ? 28 : 48);

    const chipTex = makeFibreTexture(256, 7, FIBRE_PALETTES.husk);
    const chipMat = new THREE.MeshStandardMaterial({ map: chipTex, bumpMap: chipTex, bumpScale: 4, roughness: 0.92, envMapIntensity: 0.55 });
    const chipGeos = Array.from({ length: CHIP_VARIANTS }, (_, v) => makeChipGeometry(101 + v * 17, lite ? 3 : 5));

    return { halfMaterials, halfGeos, shellMat, shellGeo, eyeMat, eyeGeo, chipMat, chipGeos, textures: [huskTex, cutTex, shellTex, chipTex] };
  }, [lite]);

  // ── Chips: start on the husk halves (at the husk-stage pose), end on the S-curve
  const { chips, perVariant } = useMemo(() => {
    const count = lite ? 44 : 96;
    const rand = seeded(42);
    const curve = flowCurve();
    const perVariant = Array.from({ length: CHIP_VARIANTS }, () => 0);
    const chips: Chip[] = [];
    for (let i = 0; i < count; i++) {
      const side: 1 | -1 = i % 2 === 0 ? 1 : -1;
      halfTransform(side, 1, 1, tmpObj);
      tmpObj.updateMatrix();
      const start = pointOnHalf(side, rand, new THREE.Vector3()).applyMatrix4(tmpObj.matrix);

      const t = clamp01(i / (count - 1) + (rand() - 0.5) * 0.04);
      const swell = Math.sin(Math.PI * t);
      const offset = new THREE.Vector3(rand() - 0.5, rand() - 0.5, rand() - 0.5)
        .normalize()
        .multiplyScalar((0.16 + 0.62 * swell) * Math.cbrt(rand()));
      const variant = i % CHIP_VARIANTS;
      chips.push({
        variant,
        slot: perVariant[variant]++,
        order: t,
        start,
        end: curve.getPointAt(t).add(offset),
        scale: (0.17 + rand() * 0.19) * (0.5 + 0.65 * swell),
        rotation: new THREE.Quaternion().setFromEuler(new THREE.Euler(rand() * 6.3, rand() * 6.3, rand() * 6.3)),
        axis: new THREE.Vector3(rand() - 0.5, rand() - 0.5, rand() - 0.5).normalize(),
        speed: 0.1 + rand() * 0.25,
        phase: rand() * Math.PI * 2,
      });
    }
    return { chips, perVariant };
  }, [lite]);

  useEffect(() => {
    const rand = seeded(9);
    chips.forEach((c) => chipMeshes.current[c.variant]?.setColorAt(c.slot, TINTS[Math.floor(rand() * TINTS.length)]));
    chipMeshes.current.forEach((m) => m?.instanceColor && (m.instanceColor.needsUpdate = true));
  }, [chips]);

  useEffect(
    () => () => {
      const { halfMaterials, halfGeos, shellMat, shellGeo, eyeMat, eyeGeo, chipMat, chipGeos, textures } = assets;
      [...halfMaterials, shellMat, eyeMat, chipMat].forEach((m) => m.dispose());
      [...halfGeos, shellGeo, eyeGeo, ...chipGeos].forEach((g) => g.dispose());
      textures.forEach((t) => t.dispose());
    },
    [assets],
  );

  const eyes = useMemo(() => shellEyes(0.74), []);

  // ── Per-frame choreography ─────────────────────────────────────────
  useFrame((state, delta) => {
    const g = root.current;
    if (!g) return;
    const time = state.clock.elapsedTime;
    const sm = smoothed.current;
    const k = 1 - Math.pow(0.0025, delta); // scroll easing
    sm.p += (storyProgress.value - sm.p) * k;
    const kp = 1 - Math.pow(0.04, delta);
    sm.x += (pointer.current.x - sm.x) * kp;
    sm.y += (pointer.current.y - sm.y) * kp;

    const p = sm.p;
    const e = entrance.current.value;
    const s = smooth(seg(p, BEATS.split));
    const h = smooth(seg(p, BEATS.husk));
    const f = seg(p, BEATS.fracture);
    const c = smooth(seg(p, BEATS.flow));

    // Whole group: gentle idle sway while closed, steadier once split.
    const idle = 1 - s;
    g.rotation.y = idle * Math.sin(time * 0.3) * 0.55 + sm.x * 0.25 - (1 - e) * 0.6 + c * (-0.3 + Math.sin(time * 0.14) * 0.15);
    g.rotation.x = 0.1 * idle + sm.y * -0.12 + c * 0.08;
    g.position.y = Math.sin(time * 0.5) * 0.05;
    g.scale.setScalar(0.82 + e * 0.18);

    // Husk halves: split open, turn to show fibre, then fade as chips take over.
    halves.current.forEach((mesh, i) => {
      if (!mesh) return;
      const side = i === 0 ? 1 : -1;
      halfTransform(side, s, h, mesh);
      mesh.scale.setScalar(Math.max(0.001, 1 - f * 0.55));
      mesh.visible = f < 1;
    });
    const fade = 1 - f;
    assets.halfMaterials.forEach((m) => {
      m.transparent = f > 0;
      m.opacity = fade;
    });

    // Inner shell: revealed by the split, then drops away.
    if (shell.current) {
      shell.current.position.set(0, -2.6 * h, -1.2 * h);
      shell.current.rotation.set(time * 0.15 + h * 1.2, time * 0.2, 0);
      shell.current.scale.setScalar(Math.max(0.001, 1 - 0.5 * h));
      shell.current.visible = h < 0.99 && s > 0.01;
    }

    // Chips: appear on the husk surface, then flow into the S-curve.
    const showChips = f > 0;
    for (const chip of chips) {
      const mesh = chipMeshes.current[chip.variant];
      if (!mesh) continue;
      const ci = smooth(clamp01(c * 1.5 - chip.order * 0.5));
      spinQ.setFromAxisAngle(chip.axis, time * chip.speed * ci + chip.phase);
      tmpQ.copy(chip.rotation).multiply(spinQ);
      tmpP.lerpVectors(chip.start, chip.end, ci);
      tmpP.y += Math.sin(time * 0.6 + chip.phase) * 0.035 * ci;
      tmpS.setScalar(showChips ? chip.scale * lerp(0.55, 1, ci) * Math.min(1, f * 1.6) : 0);
      tmpMat.compose(tmpP, tmpQ, tmpS);
      mesh.setMatrixAt(chip.slot, tmpMat);
    }
    chipMeshes.current.forEach((m) => {
      if (!m) return;
      m.instanceMatrix.needsUpdate = true;
      m.visible = showChips;
    });

    // Coir strands and gold motes arrive with the finished cluster.
    strandFade.current.value = seg(p, [0.8, 1]);
    if (sparkles.current) {
      sparkles.current.visible = c > 0.3;
      sparkles.current.scale.setScalar(Math.max(0.001, c));
    }

    // Camera: frame the coconut tightly, widen as the story spreads out.
    const aspect = state.size.width / state.size.height;
    const width = lerp(lerp(lerp(3.3, 5.2, s), 4.8, h), aspect < 1.3 ? 5.2 : 6.6, c);
    const height = lerp(3.4, 3.2, c);
    const t = Math.tan(((38 / 2) * Math.PI) / 180);
    const z = Math.max(width / (2 * t * aspect), height / (2 * t));
    state.camera.position.z += (z - state.camera.position.z) * kp;
  });

  return (
    <group ref={root}>
      {assets.halfGeos.map((geo, i) => (
        <mesh
          key={i}
          ref={(m) => {
            halves.current[i] = m;
          }}
          geometry={geo}
          material={assets.halfMaterials}
        />
      ))}

      <group ref={shell}>
        <mesh geometry={assets.shellGeo} material={assets.shellMat} />
        {eyes.map((pos, i) => (
          <mesh key={i} geometry={assets.eyeGeo} material={assets.eyeMat} position={pos} scale={[1, 0.45, 1]} />
        ))}
      </group>

      {assets.chipGeos.map((geo, v) => (
        <instancedMesh
          key={v}
          ref={(m) => {
            chipMeshes.current[v] = m;
          }}
          args={[geo, assets.chipMat, perVariant[v]]}
          frustumCulled={false}
        />
      ))}

      <FibreStrands count={lite ? 4 : 8} segments={lite ? 60 : 140} entrance={strandFade} />

      <group ref={sparkles}>
        <Sparkles count={lite ? 18 : 42} scale={[6, 3, 2]} size={lite ? 2 : 2.6} speed={0.18} opacity={0.6} color="#d8bf98" noise={0.6} />
      </group>
    </group>
  );
}
