import { Container } from "@/components/ui/Container";
import { Photo } from "@/components/ui/Photo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { images } from "@/lib/images";

// Potential applications from the brief — publish only once approved.
const applications = [
  { name: "Plant growing media", text: "As a component of potting and growing mixes." },
  { name: "Nurseries", text: "For raising young plants in pots and trays." },
  { name: "Horticulture", text: "Across ornamental and commercial horticulture." },
  { name: "Gardening", text: "For home gardens, containers and raised beds." },
  { name: "Agricultural growing environments", text: "In protected and controlled growing setups." },
];

/** Practical applications of Coco Husk Chips. */
export function Solutions() {
  return (
    <section id="solutions" aria-labelledby="solutions-title" className="relative border-t border-line bg-forest-900 py-section">
      <div aria-hidden className="grain absolute inset-0" />
      <Container className="relative grid gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="relative lg:col-span-5">
          <Photo
            image={images.plantNursery}
            sizes="(min-width: 1024px) 38vw, 92vw"
            aspect="aspect-[4/5]"
          />
          <Photo
            image={images.seedlingTrays}
            sizes="(min-width: 1024px) 18vw, 45vw"
            aspect="aspect-square"
            className="absolute -right-4 -bottom-12 w-[45%] border-8 border-forest-900 sm:-right-8 lg:-right-16"
          />
        </div>

        <div className="flex flex-col gap-12 pt-8 lg:col-span-6 lg:col-start-7 lg:pt-0">
          <SectionHeading
            id="solutions-title"
            index="04"
            eyebrow="Solutions"
            title="Growing media for horticulture."
            description="Coco Husk Chips are used as a growing medium wherever plants need an open, free-draining root environment."
          />

          <ol className="border-t border-line">
            {applications.map((a, i) => (
              <li key={a.name} className="group border-b border-line">
                <div className="flex items-baseline gap-6 py-6 transition-[padding] duration-(--duration-base) ease-out-expo hover:pl-3 md:gap-10">
                  <span className="eyebrow text-ink-subtle tabular-nums transition-colors group-hover:text-gold-400">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="flex flex-1 flex-col gap-1 md:flex-row md:items-baseline md:justify-between md:gap-8">
                    <h3 className="text-h4 font-serif text-ivory-100 transition-colors group-hover:text-gold-300 md:text-[1.75rem]">
                      {a.name}
                    </h3>
                    <p className="text-small text-ink-muted md:max-w-[16rem] md:text-right">{a.text}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>

          <p className="text-small text-ink-subtle italic">
            Applications shown for preview, subject to Samarthya&rsquo;s approval. Photography is illustrative.
          </p>
        </div>
      </Container>
    </section>
  );
}
