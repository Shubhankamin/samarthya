"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { BEATS, storyProgress } from "@/lib/storyProgress";

/**
 * Scroll driver for the hero story. Mounted inside the tall hero section; it
 * scrubs one GSAP timeline across the section's scroll distance:
 *   - writes progress to `storyProgress` for the 3D scene,
 *   - cross-fades the hero copy and the three story captions,
 *   - fills the step indicator and sets data-stage on the section.
 *
 * The stage itself is CSS `position: sticky`, so no pin spacers are needed.
 * Reduced motion: nothing runs; the section is static (see Hero.tsx).
 */
export function HeroStory() {
  const marker = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const section = marker.current?.closest<HTMLElement>("[data-story-root]");
    if (!section) return;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const q = gsap.utils.selector(section);
      const captions = [q('[data-story="stage-1"]'), q('[data-story="stage-2"]'), q('[data-story="stage-3"]')];
      gsap.set(captions, { autoAlpha: 0, y: 40 });
      gsap.set(q('[data-story="steps"]'), { autoAlpha: 0 });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
          onUpdate: (self) => {
            storyProgress.value = self.progress;
            const p = self.progress;
            const stage = p < BEATS.split[0] ? 0 : p < BEATS.husk[0] ? 1 : p < BEATS.fracture[0] + 0.04 ? 2 : 3;
            if (section.dataset.stage !== String(stage)) section.dataset.stage = String(stage);
          },
        },
      });

      // Timeline runs 0 → 1 so positions read as scroll progress.
      tl.to(q('[data-story="intro"]'), { autoAlpha: 0, y: -48, duration: 0.1 }, 0.05)
        .to(q('[data-story="rail"]'), { autoAlpha: 0, duration: 0.05 }, 0.02)
        .to(q('[data-story="steps"]'), { autoAlpha: 1, duration: 0.05 }, 0.08)
        .fromTo(q('[data-story="bar"]'), { scaleX: 0 }, { scaleX: 1, duration: 0.86 }, 0.1)
        // 01 · The coconut
        .to(captions[0], { autoAlpha: 1, y: 0, duration: 0.06 }, 0.16)
        .to(captions[0], { autoAlpha: 0, y: -40, duration: 0.05 }, 0.37)
        // 02 · The husk
        .to(captions[1], { autoAlpha: 1, y: 0, duration: 0.06 }, 0.44)
        .to(captions[1], { autoAlpha: 0, y: -40, duration: 0.05 }, 0.63)
        // 03 · Coco Husk Chips (holds to the end)
        .to(captions[2], { autoAlpha: 1, y: 0, duration: 0.06 }, 0.74)
        .set({}, {}, 1);

      return () => {
        storyProgress.value = 0;
      };
    });

    // Layout can change after fonts and images load.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);

    return () => {
      window.removeEventListener("load", refresh);
      mm.revert();
    };
  });

  return <span ref={marker} hidden />;
}
