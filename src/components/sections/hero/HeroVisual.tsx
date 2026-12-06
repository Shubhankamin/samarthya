import type { ComponentPropsWithoutRef } from "react";
import { HeroCanvas } from "@/components/three/HeroCanvas";
import { cn } from "@/lib/cn";

/**
 * Static layered-ribbon composition for the hero.
 *
 * Inspired by the flowing, layered construction of the Samarthya mark — it is
 * an abstract brand visual, NOT a reproduction of the logo. In Phase 3 the
 * React Three Fiber centrepiece (HeroCanvas) fades in above this; the SVG
 * remains as the fallback for reduced motion, no-WebGL and while loading.
 */

const LAYERS = 7;

/**
 * One ribbon band following an S-curve. Both edges share their end points, so
 * every band tapers to a fine tip at each end. `i` offsets and thins each layer.
 */
function band(i: number): string {
  const o = i * 20; // vertical offset between layers
  const w = 58 - i * 5; // belly thickness, thinner toward the back
  const x0 = 50 + i * 6;
  const y0 = 480 - o;
  const x1 = 575 - i * 4;
  const y1 = 170 - o * 0.6;
  const c1 = [200, 130 - o * 0.4];
  const c2 = [400, 660 - o * 1.1];
  const top = `M ${x0} ${y0} C ${c1[0]} ${c1[1]}, ${c2[0]} ${c2[1]}, ${x1} ${y1}`;
  const bottom = `C ${c2[0] + 10} ${c2[1] + w}, ${c1[0] - 10} ${c1[1] + w}, ${x0} ${y0} Z`;
  return `${top} ${bottom}`;
}

type HeroVisualProps = ComponentPropsWithoutRef<"div">;

export function HeroVisual({ className, ...props }: HeroVisualProps) {
  return (
    <div aria-hidden data-hero-visual className={cn("group/visual", className)} {...props}>
      <div data-hero="visual" className="absolute inset-0">
      {/* Soft champagne aura */}
      <div data-hero="aura" className="absolute inset-[8%] rounded-full bg-[radial-gradient(closest-side,rgb(198_164_119/0.22),rgb(198_164_119/0.06)_55%,transparent)] blur-2xl" />

      <svg
        viewBox="0 0 620 620"
        fill="none"
        className="relative size-full transition-opacity duration-[1.6s] ease-out group-data-[3d=ready]/visual:opacity-0"
      >
        <defs>
          <linearGradient id="ribbon-face" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#8e714c" />
            <stop offset="0.35" stopColor="#e6d3b3" />
            <stop offset="0.6" stopColor="#c6a477" />
            <stop offset="1" stopColor="#6f5839" />
          </linearGradient>
          <linearGradient id="ribbon-edge" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#f4ecdf" stopOpacity="0" />
            <stop offset="0.5" stopColor="#f4ecdf" stopOpacity="0.7" />
            <stop offset="1" stopColor="#f4ecdf" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Back layers first so front bands overlap them */}
        {Array.from({ length: LAYERS }, (_, k) => {
          const i = LAYERS - 1 - k;
          return (
            <g key={i} opacity={1 - i * 0.12}>
              <path d={band(i)} fill="url(#ribbon-face)" />
              <path
                d={band(i)}
                stroke="url(#ribbon-edge)"
                strokeWidth={0.75}
                opacity={0.6}
              />
            </g>
          );
        })}
      </svg>

      {/* Progressive 3D layer — fades in over the SVG once ready */}
      <div className="absolute -inset-x-[8%] inset-y-0 opacity-0 transition-opacity duration-[1.6s] ease-out group-data-[3d=ready]/visual:opacity-100">
        <HeroCanvas />
      </div>
      </div>
    </div>
  );
}
