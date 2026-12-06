import { Droplets, Flower2, Hourglass, Sprout, Wind } from "lucide-react";
import { ChipsIllustration } from "@/components/illustrations/ChipsIllustration";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Pending, Placeholder } from "@/components/ui/Placeholder";
import { Photo } from "@/components/ui/Photo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { images } from "@/lib/images";

// Properties from the client brief. Wording is descriptive, not measured.
const properties = [
  { icon: Wind, name: "Aeration", text: "An open, chunky structure keeps air around the roots." },
  { icon: Droplets, name: "Drainage", text: "Lets excess water drain freely through the medium." },
  { icon: Sprout, name: "Root development", text: "Supports healthy root growth." },
  { icon: Hourglass, name: "Slow to decompose", text: "Resistant to decomposition." },
  { icon: Flower2, name: "Horticultural use", text: "Suited to horticultural growing applications." },
];

const specs: { label: string; value?: string }[] = [
  { label: "Origin", value: "Fibrous outer layer of coconut husk" },
  { label: "Primary use", value: "Growing medium for horticulture" },
  { label: "Available sizes" },
  { label: "Grades" },
  { label: "Packaging" },
  { label: "Technical specifications" },
];

/** Featured product. Sizes, grades, packaging and specs are client placeholders. */
export function ProductShowcase() {
  return (
    <section id="product" aria-labelledby="product-title" className="relative overflow-hidden border-t border-line py-section">
      <div aria-hidden className="absolute -top-1/4 -left-1/4 size-[70vw] rounded-full bg-[radial-gradient(closest-side,rgb(139_94_60/0.16),transparent)]" />
      <Container className="relative grid gap-16 lg:grid-cols-12 lg:gap-10">
        {/* Visuals */}
        <div className="flex flex-col gap-4 lg:sticky lg:top-28 lg:col-span-6 lg:self-start">
          <Placeholder label="Client product photo: Coco Husk Chips" aspect="aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5]">
            <ChipsIllustration id="product" className="absolute inset-0 scale-110 opacity-70" />
          </Placeholder>
          <div className="grid grid-cols-2 gap-4">
            <Photo image={images.huskMacro} sizes="(min-width: 1024px) 22vw, 45vw" aspect="aspect-square" caption="Husk fibre, the source material" />
            <Photo image={images.huskDark} sizes="(min-width: 1024px) 22vw, 45vw" aspect="aspect-square" caption="Coconut husk" />
          </div>
        </div>

        {/* Details */}
        <div className="flex flex-col gap-12 lg:col-span-6 lg:col-start-7">
          <SectionHeading
            id="product-title"
            index="03"
            eyebrow="Featured product"
            title={
              <>
                Coco Husk <em className="text-metallic">Chips</em>
              </>
            }
          />

          <p className="max-w-copy text-lead text-ink">
            Coco Husk Chips are small pieces extracted from the fibrous outer
            layer of coconut husks. They serve as a growing medium for plants,
            providing aeration and drainage in horticultural applications.
          </p>

          <ul className="grid gap-px border-y border-line bg-line sm:grid-cols-2">
            {properties.map(({ icon: Icon, name, text }) => (
              <li key={name} className="flex gap-4 bg-canvas py-6 sm:pr-6 sm:even:pl-6 sm:last:col-span-2">
                <Icon aria-hidden strokeWidth={1.25} className="mt-1 size-5 shrink-0 text-gold-400" />
                <div className="flex flex-col gap-1">
                  <h3 className="font-sans text-body font-semibold text-ivory-100">{name}</h3>
                  <p className="text-small text-ink-muted">{text}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-5">
            <h3 className="eyebrow text-gold-400">Product details</h3>
            <dl className="divide-y divide-line border-y border-line">
              {specs.map((s) => (
                <div key={s.label} className="grid grid-cols-[minmax(0,10rem)_1fr] gap-4 py-4 text-small">
                  <dt className="text-ink-subtle">{s.label}</dt>
                  <dd className="text-ivory-100">{s.value ?? <Pending />}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row">
            <Button href="#contact" arrow className="w-full sm:w-auto">
              Product enquiry
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
