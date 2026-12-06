"use client";

import { useRef, type ComponentPropsWithoutRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { onIntroComplete } from "@/lib/intro";

/**
 * Renders the hero <section> and owns its entrance + ambient motion.
 * Markup stays in the Server Component (Hero.tsx); targets are found via
 * data-hero attributes:
 *
 *   data-hero-line         headline line (inner span inside an overflow mask)
 *   data-hero="eyebrow"    eyebrow label   ·  data-hero="eyebrow-line"
 *   data-hero="desc"       description     ·  data-hero="cta"   (each button)
 *   data-hero="rail-line"  rail divider    ·  data-hero="rail"  (rail items)
 *   data-hero="visual"     brand visual    ·  data-hero="fibres" / "aura"
 *
 * Initial states are applied while the intro overlay still covers the page,
 * so nothing flashes. Reduced motion: no transforms, content shown as-is.
 */
export function HeroAnimator(props: ComponentPropsWithoutRef<"section">) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(root);
        const header = document.querySelector("header");

        // ── Initial (hidden) states ────────────────────────────────
        gsap.set(q("[data-hero-line]"), { yPercent: 115, rotate: 2.5, transformOrigin: "0% 100%" });
        gsap.set(q('[data-hero="eyebrow-line"]'), { scaleX: 0, transformOrigin: "0% 50%" });
        gsap.set(q('[data-hero="rail-line"]'), { scaleX: 0, transformOrigin: "0% 50%" });
        gsap.set(q('[data-hero="eyebrow"], [data-hero="desc"], [data-hero="cta"], [data-hero="rail"]'), { autoAlpha: 0, y: 24 });
        gsap.set(q('[data-hero="visual"]'), { autoAlpha: 0, scale: 1.08 });
        if (header) gsap.set(header, { autoAlpha: 0, y: -16 });

        let tl: gsap.core.Timeline | undefined;

        const unsubscribe = onIntroComplete(() => {
          tl = gsap.timeline({ defaults: { ease: "expo.out" } });
          tl.to(q('[data-hero="visual"]'), { autoAlpha: 1, scale: 1, duration: 2.4 }, 0)
            .to(q("[data-hero-line]"), { yPercent: 0, rotate: 0, duration: 1.4, stagger: 0.12 }, 0.15)
            .to(q('[data-hero="eyebrow-line"]'), { scaleX: 1, duration: 1.1, ease: "power3.inOut" }, 0.1)
            .to(q('[data-hero="eyebrow"]'), { autoAlpha: 1, y: 0, duration: 1 }, 0.2)
            .to(q('[data-hero="desc"]'), { autoAlpha: 1, y: 0, duration: 1.2 }, 0.65)
            .to(q('[data-hero="cta"]'), { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.1 }, 0.8)
            .to(q('[data-hero="rail-line"]'), { scaleX: 1, duration: 1.4, ease: "power3.inOut" }, 0.9)
            .to(q('[data-hero="rail"]'), { autoAlpha: 1, y: 0, duration: 1, stagger: 0.08 }, 1.1);
          if (header) {
            tl.to(header, { autoAlpha: 1, y: 0, duration: 1.2, clearProps: "transform,opacity,visibility" }, 0.45);
          }
        });

        // ── Ambient atmosphere ─────────────────────────────────────
        const fibres = q('[data-hero="fibres"]');
        const aura = q('[data-hero="aura"]');
        const drift = gsap.to(fibres, { xPercent: -3, yPercent: 1.5, duration: 18, ease: "sine.inOut", yoyo: true, repeat: -1 });
        const breathe = gsap.to(aura, { scale: 1.08, opacity: 0.75, duration: 6, ease: "sine.inOut", yoyo: true, repeat: -1 });

        // Subtle pointer parallax on the atmosphere (fine pointers only).
        let removePointer = () => {};
        if (window.matchMedia("(hover: hover) and (pointer: fine)").matches && root.current) {
          const section = root.current;
          const fx = gsap.quickTo(fibres, "x", { duration: 1.6, ease: "power3.out" });
          const fy = gsap.quickTo(fibres, "y", { duration: 1.6, ease: "power3.out" });
          const onMove = (e: PointerEvent) => {
            const nx = e.clientX / window.innerWidth - 0.5;
            const ny = e.clientY / window.innerHeight - 0.5;
            fx(nx * -24);
            fy(ny * -14);
          };
          section.addEventListener("pointermove", onMove);
          removePointer = () => section.removeEventListener("pointermove", onMove);
        }

        return () => {
          unsubscribe();
          tl?.kill();
          drift.kill();
          breathe.kill();
          removePointer();
        };
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return <section ref={root} {...props} />;
}
