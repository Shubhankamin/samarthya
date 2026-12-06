import { Container } from "@/components/ui/Container";
import { Photo } from "@/components/ui/Photo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { images } from "@/lib/images";

const pillars = [
  { name: "Materials", text: "Natural coconut resources and their by-products." },
  { name: "Solutions", text: "Processed coconut-based materials and their practical applications." },
  { name: "Growth", text: "Sustainable material use, innovation and long-term value." },
];

/** Brand introduction. Company history and achievements: awaiting client. */
export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative border-t border-line py-section">
      <Container className="grid gap-16 lg:grid-cols-12 lg:gap-8">
        <div className="flex flex-col gap-12 lg:col-span-6 lg:pt-16">
          <SectionHeading
            id="about-title"
            index="01"
            eyebrow="About Samarthya"
            title={
              <>
                Where the coconut <em className="text-metallic">becomes</em> material.
              </>
            }
          />

          <div className="flex max-w-copy flex-col gap-6 text-ink-muted">
            <p className="text-lead text-ink">
              Samarthya is a coconut-based materials company. We work with the
              coconut and its by-products, above all the fibrous husk, and
              process these natural resources into useful materials and
              solutions.
            </p>
            <p>
              Our first product is Coco Husk Chips: pieces of coconut husk used
              as a growing medium in horticulture. It is the starting point for
              the wider range of coconut-derived materials Samarthya aims to
              grow into.
            </p>
          </div>

          <dl className="grid gap-px border-y border-line bg-line sm:grid-cols-3">
            {pillars.map((p, i) => (
              <div key={p.name} className="flex flex-col gap-3 bg-canvas py-6 sm:px-5 sm:first:pl-0">
                <dt className="flex items-baseline gap-3">
                  <span className="eyebrow text-ink-subtle tabular-nums">0{i + 1}</span>
                  <span className="font-serif text-h4 text-gold-300">{p.name}</span>
                </dt>
                <dd className="text-small text-ink-muted">{p.text}</dd>
              </div>
            ))}
          </dl>

          <p className="text-small text-ink-subtle italic">
            Company story, history and location to be added once confirmed by Samarthya.
          </p>
        </div>

        {/* Asymmetric image composition */}
        <div className="relative lg:col-span-5 lg:col-start-8">
          <Photo
            image={images.coconutCracked}
            sizes="(min-width: 1024px) 38vw, 90vw"
            aspect="aspect-[4/5]"
            className="ml-auto w-[88%] lg:w-full"
          />
          <Photo
            image={images.coconutFarm}
            sizes="(min-width: 1024px) 20vw, 50vw"
            aspect="aspect-[4/3]"
            className="relative -mt-24 w-[58%] border-8 border-canvas sm:-mt-32 lg:-ml-24 lg:w-[62%]"
          />
          <p className="mt-4 max-w-xs text-small text-ink-subtle">
            Illustrative photography. Not Samarthya&rsquo;s own plantation or facilities.
          </p>
        </div>
      </Container>
    </section>
  );
}
