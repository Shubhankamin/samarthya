"use client";

import { useEffect, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { gsap } from "@/lib/gsap";
import { onIntroComplete } from "@/lib/intro";
import { RibbonStack } from "./RibbonStack";

type HeroSceneProps = {
  /** Lighter geometry and pixel ratio for small / low-power screens. */
  lite: boolean;
  /** Pause rendering entirely (e.g. hero scrolled out of view). */
  paused: boolean;
  onReady: () => void;
};

/**
 * R3F canvas for the hero centrepiece. Lighting comes from in-scene
 * Lightformers baked into an environment map — no external HDR downloads.
 * Background is transparent so the CSS atmosphere shows through.
 */
export default function HeroScene({ lite, paused, onReady }: HeroSceneProps) {
  const pointer = useRef({ x: 0, y: 0 });
  const entrance = useRef({ value: 0 });

  // Window-level pointer tracking: the canvas sits behind the hero copy with
  // pointer-events disabled, so R3F's own pointer state never updates.
  useEffect(() => {
    if (lite) return;
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [lite]);

  // Entrance: unfurl after the intro curtain lifts.
  useEffect(() => {
    let tween: gsap.core.Tween | undefined;
    const unsubscribe = onIntroComplete(() => {
      tween = gsap.to(entrance.current, { value: 1, duration: 2.8, ease: "expo.out", delay: 0.1 });
    });
    return () => {
      unsubscribe();
      tween?.kill();
    };
  }, []);

  return (
    <Canvas
      dpr={lite ? 1 : [1, 1.75]}
      frameloop={paused ? "never" : "always"}
      gl={{ antialias: !lite, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0, 8.2], fov: 38 }}
      onCreated={() => requestAnimationFrame(onReady)}
      style={{ pointerEvents: "none" }}
    >
      <ambientLight intensity={0.25} />
      <directionalLight position={[3, 4, 5]} intensity={1.1} color="#f4ecdf" />

      <RibbonStack
        layers={lite ? 5 : 7}
        segments={lite ? 90 : 200}
        pointer={pointer}
        entrance={entrance}
      />

      <Environment resolution={lite ? 64 : 256} frames={1}>
        {/* Warm key from above */}
        <Lightformer form="rect" intensity={2.4} color="#f4e2c2" position={[0, 5, 2]} scale={[10, 2, 1]} rotation-x={Math.PI / 2} />
        {/* Long strip lights for sweeping metallic highlights */}
        <Lightformer form="rect" intensity={3} color="#ffffff" position={[-5, 1, 1]} scale={[0.4, 8, 1]} rotation-y={Math.PI / 2} />
        <Lightformer form="rect" intensity={1.6} color="#e6d3b3" position={[5, -1, 1]} scale={[0.6, 8, 1]} rotation-y={-Math.PI / 2} />
        {/* Deep green fill from below, tying the gold to the brand ground */}
        <Lightformer form="rect" intensity={0.8} color="#263d30" position={[0, -5, 0]} scale={[10, 4, 1]} rotation-x={-Math.PI / 2} />
        {/* Broad warm fill behind the camera — lifts camera-facing surfaces */}
        <Lightformer form="rect" intensity={1.4} color="#f0dcb8" position={[0, 0, 9]} scale={[14, 8, 1]} />
        <Lightformer form="ring" intensity={1.2} color="#f4ecdf" position={[2, 2, 6]} scale={2} />
      </Environment>
    </Canvas>
  );
}
