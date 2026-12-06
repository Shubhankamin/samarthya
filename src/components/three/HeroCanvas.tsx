"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

// three.js and R3F are loaded only in the browser, in their own chunk.
const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

type Capability = "pending" | "full" | "lite" | "none";

function detectCapability(): Capability {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "none";

  const probe = document.createElement("canvas");
  const gl = probe.getContext("webgl2") ?? probe.getContext("webgl");
  if (!gl) return "none";
  gl.getExtension("WEBGL_lose_context")?.loseContext();

  const nav = navigator as Navigator & { deviceMemory?: number };
  const lowMemory = nav.deviceMemory !== undefined && nav.deviceMemory < 4;
  const fewCores = (navigator.hardwareConcurrency ?? 8) <= 4;
  const small = window.matchMedia("(max-width: 63.99rem)").matches;
  const coarse = window.matchMedia("(pointer: coarse)").matches;

  if (lowMemory && fewCores) return "none";
  return small || coarse || lowMemory ? "lite" : "full";
}

/**
 * Progressive 3D layer for the hero visual. The static SVG illustration (rendered by
 * the server) stays visible until the scene reports ready; it remains the
 * fallback for reduced motion, missing WebGL and low-power devices.
 */
export function HeroCanvas() {
  const container = useRef<HTMLDivElement>(null);
  const [capability, setCapability] = useState<Capability>("pending");
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // Defer detection until the browser is idle so it never competes with
    // first paint or the intro animation.
    const run = () => setCapability(detectCapability());
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(run, { timeout: 1200 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(run, 300);
    return () => clearTimeout(id);
  }, []);

  // Stop rendering whenever the hero is off-screen.
  useEffect(() => {
    const el = container.current;
    if (!el || capability === "none" || capability === "pending") return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      rootMargin: "100px",
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [capability]);

  const handleReady = useCallback(() => {
    container.current?.closest("[data-hero-visual]")?.setAttribute("data-3d", "ready");
  }, []);

  if (capability === "pending" || capability === "none") return null;

  return (
    <div ref={container} aria-hidden className="absolute inset-0">
      <HeroScene lite={capability === "lite"} paused={!visible} onReady={handleReady} />
    </div>
  );
}
