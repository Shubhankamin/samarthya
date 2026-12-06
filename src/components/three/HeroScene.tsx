"use client";

import { useEffect, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { gsap } from "@/lib/gsap";
import { onIntroComplete } from "@/lib/intro";
import { CoconutStory } from "./CoconutStory";

type HeroSceneProps = {
  /** Lighter geometry and pixel ratio for small / low-power screens. */
  lite: boolean;
  /** Pause rendering entirely (e.g. hero scrolled out of view). */
  paused: boolean;
  onReady: () => void;
};

/**
 * R3F canvas for the scroll-driven coconut story. Warm key light, champagne
 * rim and a forest-green bounce tie the natural material to the palette.
 * Lightformers bake a soft environment in-scene — no external HDR downloads.
 */
export default function HeroScene({ lite, paused, onReady }: HeroSceneProps) {
  const pointer = useRef({ x: 0, y: 0 });
  const entrance = useRef({ value: 0 });

  // Window-level pointer tracking: the canvas has pointer-events disabled.
  useEffect(() => {
    if (lite) return;
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [lite]);

  // Entrance: the coconut settles in as the intro curtain lifts.
  useEffect(() => {
    let tween: gsap.core.Tween | undefined;
    const unsubscribe = onIntroComplete(() => {
      tween = gsap.to(entrance.current, { value: 1, duration: 2.6, ease: "power3.out", delay: 0.1 });
    });
    return () => {
      unsubscribe();
      tween?.kill();
    };
  }, []);

  return (
    <Canvas
      dpr={lite ? [1, 1.5] : [1, 1.75]}
      frameloop={paused ? "never" : "always"}
      gl={{ antialias: !lite, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0, 7], fov: 38 }}
      onCreated={() => requestAnimationFrame(onReady)}
      style={{ pointerEvents: "none" }}
    >
      <ambientLight intensity={0.4} color="#f4ecdf" />
      <directionalLight position={[4, 5, 6]} intensity={2} color="#fbe7cc" />
      <directionalLight position={[-5, 2, -4]} intensity={2.2} color="#c6a477" />
      <directionalLight position={[-3, -4, 3]} intensity={0.7} color="#4a6553" />

      <CoconutStory lite={lite} pointer={pointer} entrance={entrance} />

      <Environment resolution={lite ? 32 : 128} frames={1}>
        <Lightformer form="rect" intensity={1.6} color="#f4e2c2" position={[0, 5, 2]} scale={[10, 2, 1]} rotation-x={Math.PI / 2} />
        <Lightformer form="rect" intensity={0.9} color="#e6d3b3" position={[0, 0, 9]} scale={[14, 8, 1]} />
        <Lightformer form="rect" intensity={0.6} color="#263d30" position={[0, -5, 0]} scale={[10, 4, 1]} rotation-x={-Math.PI / 2} />
      </Environment>
    </Canvas>
  );
}
