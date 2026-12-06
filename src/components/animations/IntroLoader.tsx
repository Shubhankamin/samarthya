"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { isIntroComplete, markIntroComplete } from "@/lib/intro";
import { site } from "@/lib/site";

const WORD = site.name.toUpperCase().split("");

/**
 * Short brand intro (~2s): wordmark rises letter by letter, a gold hairline
 * draws beneath, then the curtain wipes upward into the hero.
 *
 * Safety nets:
 * - `.intro-failsafe` (globals.css) hides the overlay after 3s if JS never runs.
 * - Hidden entirely under prefers-reduced-motion.
 * - Decorative only (aria-hidden); page content is in the DOM underneath.
 *
 * NOTE: uses the placeholder wordmark until the official logo is supplied.
 */
export function IntroLoader() {
  const root = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(isIntroComplete);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const html = document.documentElement;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        markIntroComplete();
        setGone(true);
        return;
      }

      // JS is running — GSAP takes over from the CSS failsafe.
      el.classList.remove("intro-failsafe");
      html.style.overflow = "hidden";

      const tl = gsap.timeline({
        defaults: { ease: "expo.out" },
        onComplete: () => setGone(true),
      });

      tl.fromTo(
        "[data-intro-char]",
        { yPercent: 115, y: 0 },
        { yPercent: 0, duration: 1.1, stagger: 0.045 },
        0.15,
      )
        .fromTo(
          "[data-intro-line]",
          { scaleX: 0 },
          { scaleX: 1, duration: 1.1, ease: "power3.inOut" },
          0.35,
        )
        .fromTo(
          "[data-intro-tag]",
          { autoAlpha: 0, y: 8 },
          { autoAlpha: 1, y: 0, duration: 0.8 },
          0.75,
        )
        .addLabel("exit", 1.45)
        .to(
          "[data-intro-content]",
          { yPercent: -18, autoAlpha: 0, duration: 0.7, ease: "power3.in" },
          "exit",
        )
        .to(
          el,
          {
            clipPath: "inset(0% 0% 100% 0%)",
            duration: 1.0,
            ease: "power4.inOut",
            onStart: () => {
              html.style.overflow = "";
              markIntroComplete();
            },
          },
          "exit+=0.25",
        );

      return () => {
        html.style.overflow = "";
        markIntroComplete();
      };
    },
    { scope: root },
  );

  if (gone) return null;

  return (
    <div
      ref={root}
      aria-hidden
      className="intro-failsafe fixed inset-0 z-90 flex items-center justify-center bg-forest-950 [clip-path:inset(0_0_0_0)]"
    >
      <div aria-hidden className="grain absolute inset-0" />
      <div data-intro-content className="relative flex flex-col items-center gap-5">
        <p className="flex overflow-hidden pb-1 font-serif text-[clamp(2rem,6vw,3.75rem)] leading-none font-medium tracking-[0.3em] text-ivory-100">
          {WORD.map((char, i) => (
            <span
              key={i}
              data-intro-char
              className="inline-block"
              style={{ transform: "translateY(115%)" }}
            >
              {char}
            </span>
          ))}
        </p>
        <span
          data-intro-line
          className="h-px w-full origin-center bg-gold-400"
          style={{ transform: "scaleX(0)" }}
        />
        <p data-intro-tag className="eyebrow text-gold-400" style={{ opacity: 0 }}>
          {site.tagline.join(" · ")}
        </p>
      </div>
    </div>
  );
}
