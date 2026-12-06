import { ArrowRight } from "lucide-react";
import { Magnetic } from "@/components/animations/Magnetic";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { site } from "@/lib/site";
import { FibreLines } from "./hero/FibreLines";
import { HeroAnimator } from "./hero/HeroAnimator";
import { HeroStory } from "./hero/HeroStory";
import { HeroVisual } from "./hero/HeroVisual";

/**
 * Cinematic hero + scroll story. The section is several screens tall; inside
 * it a full-screen stage sticks in place while scrolling drives the story:
 *   0  hero copy · whole coconut
 *   1  "The coconut" · husk splits open
 *   2  "The husk" · shell drops away, fibre layer shown
 *   3  "Coco Husk Chips" · husk breaks into chips
 *
 * HeroAnimator (client) owns the load-in entrance; HeroStory (client) owns the
 * scroll timeline. Copy and captions share one grid cell so they cross-fade in
 * place. Reduced motion: no sticky stage; captions simply follow the copy.
 *
 * Headline and description are suggested copy pending client approval.
 */

const captions = [
  {
    step: "01 · The coconut",
    title: "It begins with the whole coconut.",
    text: "Wrapped in a thick, fibrous husk that protects the shell within.",
  },
  {
    step: "02 · The husk",
    title: "A layer of natural fibre.",
    text: "Opened up, the husk reveals a dense fibrous layer: Samarthya's raw material.",
  },
  {
    step: "03 · Coco Husk Chips",
    title: "Cut into Coco Husk Chips.",
    text: "Pieces of the husk's fibrous layer become a natural growing medium for horticulture.",
    link: { href: "#product", label: "Discover the product" },
  },
];

const steps = ["Coconut", "Husk", "Chips"];

export function Hero() {
  return (
    <HeroAnimator
      id="home"
      aria-labelledby="hero-title"
      data-story-root
      data-stage="0"
      className="group/story relative isolate motion-safe:h-[480svh]"
    >
      <HeroStory />

      {/* ── Sticky stage ───────────────────────────────────────────── */}
      <div className="relative flex min-h-svh flex-col overflow-hidden motion-safe:sticky motion-safe:top-0 motion-safe:h-svh motion-safe:min-h-[34rem]">
        {/* Atmosphere */}
        <div aria-hidden className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(110%_80%_at_70%_40%,var(--color-forest-850),var(--color-forest-950)_60%,var(--color-forest-975))]" />
          <div data-hero="fibres" className="absolute -inset-[4%] will-change-transform">
            <FibreLines className="size-full opacity-50" />
          </div>
          <div className="grain absolute inset-0" />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-forest-975/80 to-transparent" />
        </div>

        {/* 3D story: top band on phones, right side on desktop / landscape */}
        <HeroVisual className="pointer-events-none absolute inset-x-0 top-16 -z-10 h-[44%] motion-reduce:relative motion-reduce:top-0 motion-reduce:mt-16 motion-reduce:h-[40svh] sm:top-20 sm:h-[48%] lg:inset-y-0 lg:top-0 lg:right-0 lg:left-auto lg:h-full lg:w-[58%] motion-reduce:lg:absolute motion-reduce:lg:mt-0 motion-reduce:lg:h-full short:inset-y-0 short:top-0 short:left-auto short:h-full short:w-1/2" />

        {/* Copy + captions, cross-fading in one grid cell */}
        <Container className="relative flex flex-1 flex-col justify-end pt-6 pb-4 lg:justify-center lg:py-28 short:justify-center short:py-16">
          <div className="grid items-end gap-12 lg:w-[46%] lg:items-center short:w-1/2 motion-safe:[grid-template-areas:'stack']">
            <div data-story="intro" className="flex flex-col gap-5 motion-safe:[grid-area:stack] md:gap-8 short:gap-3">
              <p data-hero="eyebrow" className="eyebrow flex items-center gap-4 text-gold-400">
                <span data-hero="eyebrow-line" aria-hidden className="h-px w-10 bg-line-gold" />
                Coconut-based materials
              </p>

              <h1 id="hero-title" className="text-hero lg:text-[clamp(3rem,1rem+4.6vw,6.5rem)] short:text-[2rem]">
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

              <p data-hero="desc" className="hidden max-w-[32rem] text-lead text-ink-muted sm:block short:text-small">
                Transforming coconut-derived resources into valuable materials and
                sustainable solutions for a growing world.
              </p>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
                <span data-hero="cta" className="flex">
                  <Magnetic className="w-full sm:w-auto">
                    <Button href="#materials" arrow className="h-12 w-full sm:h-14 sm:w-auto">
                      Explore materials
                    </Button>
                  </Magnetic>
                </span>
                <span data-hero="cta" className="hidden sm:flex">
                  <Magnetic>
                    <Button href="#contact" variant="outline">
                      Business enquiries
                    </Button>
                  </Magnetic>
                </span>
              </div>
            </div>

            {captions.map((c, i) => (
              <div
                key={c.step}
                data-story={`stage-${i + 1}`}
                className="flex flex-col gap-4 motion-safe:invisible motion-safe:[grid-area:stack] md:gap-6"
              >
                <p className="eyebrow flex items-center gap-4 text-gold-400">
                  <span aria-hidden className="h-px w-10 bg-line-gold" />
                  {c.step}
                </p>
                <h2 className="max-w-[14ch] text-h3 md:text-h2 short:text-h3">{c.title}</h2>
                <p className="max-w-[28rem] text-ink-muted md:text-lead short:text-small">{c.text}</p>
                {c.link && (
                  <a
                    href={c.link.href}
                    className="group/link flex items-center gap-3 self-start text-small font-semibold tracking-[0.16em] text-ivory-100 uppercase transition-colors hover:text-gold-300"
                  >
                    {c.link.label}
                    <ArrowRight aria-hidden strokeWidth={1.5} className="size-4 transition-transform duration-(--duration-base) ease-out-expo group-hover/link:translate-x-1" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </Container>

        {/* Bottom rail: brand line at rest, step indicator during the story */}
        <Container>
          <div className="relative grid items-center py-5 text-small text-ink-subtle [grid-template-areas:'rail']">
            <span data-hero="rail-line" aria-hidden className="absolute inset-x-0 top-0 h-px bg-line" />

            <div data-story="rail" className="flex items-center justify-between gap-6 [grid-area:rail]">
              <p data-hero="rail" className="eyebrow whitespace-nowrap text-ink-muted">
                {site.tagline.join(" · ")}
              </p>
              <p data-hero="rail" className="hidden whitespace-nowrap md:block">
                Initial product — <span className="text-ivory-100">Coco Husk Chips</span>
              </p>
            </div>

            <div data-story="steps" aria-hidden className="invisible flex items-center gap-4 [grid-area:rail] motion-reduce:hidden sm:gap-6">
              <ol className="flex shrink-0 gap-4 sm:gap-6">
                {steps.map((label, i) => (
                  <li
                    key={label}
                    className={[
                      "eyebrow flex gap-2 transition-colors duration-(--duration-base)",
                      i === 0 && "group-data-[stage=1]/story:text-gold-300",
                      i === 1 && "group-data-[stage=2]/story:text-gold-300",
                      i === 2 && "group-data-[stage=3]/story:text-gold-300",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                  >
                    <span className="tabular-nums">0{i + 1}</span>
                    <span className="hidden sm:inline">{label}</span>
                  </li>
                ))}
              </ol>
              <span className="relative h-px flex-1 bg-line">
                <span data-story="bar" className="absolute inset-0 origin-left scale-x-0 bg-gold-400" />
              </span>
            </div>
          </div>
        </Container>
      </div>
    </HeroAnimator>
  );
}
