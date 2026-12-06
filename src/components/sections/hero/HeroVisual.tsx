import type { ComponentPropsWithoutRef } from "react";
import { ChipsIllustration } from "@/components/illustrations/ChipsIllustration";
import { HeroCanvas } from "@/components/three/HeroCanvas";
import { cn } from "@/lib/cn";

/**
 * Visual area of the hero story. The 3D coconut story (HeroCanvas) fades in
 * when ready; the illustrated husk chips remain as the fallback for reduced
 * motion, no-WebGL and while the 3D scene loads.
 */

type HeroVisualProps = ComponentPropsWithoutRef<"div">;

export function HeroVisual({ className, ...props }: HeroVisualProps) {
  return (
    <div aria-hidden data-hero-visual className={cn("group/visual", className)} {...props}>
      <div data-hero="visual" className="absolute inset-0">
        {/* Soft warm aura */}
        <div
          data-hero="aura"
          className="absolute inset-[4%] rounded-full bg-[radial-gradient(closest-side,rgb(198_164_119/0.16),rgb(139_94_60/0.07)_50%,transparent_75%)] will-change-transform"
        />

        <div className="absolute inset-0 flex items-center justify-center transition-opacity duration-[1.6s] ease-out group-data-[3d=ready]/visual:opacity-0">
          <ChipsIllustration id="hero" className="max-h-full max-w-full" />
        </div>

        {/* Progressive 3D layer — fades in over the SVG once ready */}
        <div className="absolute inset-0 opacity-0 transition-opacity duration-[1.6s] ease-out group-data-[3d=ready]/visual:opacity-100">
          <HeroCanvas />
        </div>
      </div>
    </div>
  );
}
