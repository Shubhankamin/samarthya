import { ArrowDown } from "lucide-react";
import { Magnetic } from "@/components/animations/Magnetic";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { site } from "@/lib/site";
import { FibreLines } from "./hero/FibreLines";
import { HeroAnimator } from "./hero/HeroAnimator";
import { HeroVisual } from "./hero/HeroVisual";

/**
 * Cinematic hero. Markup is server-rendered; HeroAnimator (client) owns the
 * entrance timeline and ambient motion via the data-hero attributes below.
 * Each headline line sits in its own overflow-hidden mask for the reveal.
 *
 * Headline and description are suggested copy pending client approval.
 */
export function Hero() {
  return (
    <HeroAnimator
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh flex-col overflow-hidden"
    >
      {/* ── Atmosphere ─────────────────────────────────────────── */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_75%_40%,var(--color-forest-850),var(--color-forest-950)_60%,var(--color-forest-975))]" />
        <div data-hero="fibres" className="absolute -inset-[4%]">
          <FibreLines className="size-full opacity-60" />
        </div>
        <div className="grain absolute inset-0" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-forest-975/80 to-transparent" />
      </div>

      {/* ── Brand visual ───────────────────────────────────────── */}
      <HeroVisual className="pointer-events-none absolute top-[14%] -right-[30%] -z-10 aspect-square w-[115vw] opacity-25 sm:-right-[18%] sm:w-[80vw] lg:top-1/2 lg:right-[1%] lg:w-[min(50vw,50rem)] lg:-translate-y-1/2 lg:opacity-100" />

      {/* ── Copy ───────────────────────────────────────────────── */}
      <Container className="flex flex-1 flex-col justify-end pt-36 pb-14 md:justify-center md:pb-20">
        <div className="flex max-w-[52rem] flex-col gap-8 md:gap-10">
          <p data-hero="eyebrow" className="eyebrow flex items-center gap-4 text-gold-400">
            <span data-hero="eyebrow-line" aria-hidden className="h-px w-10 bg-line-gold" />
            Coconut-based materials
          </p>

          <h1 id="hero-title" className="text-hero">
            <span className="block overflow-hidden pb-[0.08em]">
              <span data-hero-line className="block">Nature&rsquo;s Resources.</span>
            </span>
            <span className="block overflow-hidden pb-[0.08em]">
              <span data-hero-line className="block">Engineered</span>
            </span>
            <span className="block overflow-hidden pb-[0.08em]">
              <span data-hero-line className="block">
                for <em className="text-metallic pr-[0.06em]">Growth.</em>
              </span>
            </span>
          </h1>

          <p data-hero="desc" className="max-w-[34rem] text-lead text-ink-muted">
            Transforming coconut-derived resources into valuable materials and
            sustainable solutions for a growing world.
          </p>

          <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:gap-6">
            <span data-hero="cta" className="flex">
              <Magnetic className="w-full sm:w-auto">
                <Button href="#materials" arrow className="w-full sm:w-auto">
                  Explore materials
                </Button>
              </Magnetic>
            </span>
            <span data-hero="cta" className="flex">
              <Magnetic className="w-full sm:w-auto">
                <Button href="#contact" variant="outline" className="w-full sm:w-auto">
                  Business enquiries
                </Button>
              </Magnetic>
            </span>
          </div>
        </div>
      </Container>

      {/* ── Footer rail ────────────────────────────────────────── */}
      <Container>
        <div className="relative flex items-center justify-between gap-6 py-6 text-small text-ink-subtle">
          <span data-hero="rail-line" aria-hidden className="absolute inset-x-0 top-0 h-px bg-line" />
          <p data-hero="rail" className="eyebrow hidden whitespace-nowrap text-ink-muted lg:block">
            {site.tagline.join(" · ")}
          </p>
          <a
            data-hero="rail"
            href="#about"
            className="group flex items-center gap-3 whitespace-nowrap transition-colors hover:text-ivory-100"
          >
            <span className="eyebrow">Scroll to discover</span>
            <ArrowDown
              aria-hidden
              strokeWidth={1.25}
              className="size-4 transition-transform duration-(--duration-base) ease-out-expo group-hover:translate-y-1"
            />
          </a>
          <p data-hero="rail" className="hidden whitespace-nowrap md:block">
            Initial product — <span className="text-ivory-100">Coco Husk Chips</span>
          </p>
        </div>
      </Container>
    </HeroAnimator>
  );
}
