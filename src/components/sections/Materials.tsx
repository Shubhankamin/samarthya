import { ChipsIllustration } from "@/components/illustrations/ChipsIllustration";
import { Container } from "@/components/ui/Container";
import { Photo } from "@/components/ui/Photo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";
import { images } from "@/lib/images";

type Material = {
  name: string;
  tag: string;
  current?: boolean;
  text: string;
};

const materials: Material[] = [
  {
    name: "Coconut husk",
    tag: "Raw material",
    text: "The thick fibrous layer around the coconut shell. A by-product of the coconut, and Samarthya's primary raw material.",
  },
  {
    name: "Coir fibre",
    tag: "Natural component",
    text: "The natural fibres that make up the husk and give it its structure and characteristic texture.",
  },
  {
    name: "Coco Husk Chips",
    tag: "Our product",
    current: true,
    text: "Small pieces cut from the husk's fibrous outer layer, used as a horticultural growing medium.",
  },
];

/** Coconut-derived raw materials. Only Coco Husk Chips is a confirmed product. */
export function Materials() {
  return (
    <section id="materials" aria-labelledby="materials-title" className="relative border-t border-line bg-forest-900 py-section">
      <div aria-hidden className="grain absolute inset-0" />
      <Container className="relative flex flex-col gap-16 md:gap-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            id="materials-title"
            index="02"
            eyebrow="Materials"
            title="From the husk, a material."
            className="lg:col-span-7"
          />
          <p className="max-w-copy text-lead text-ink-muted lg:col-span-5">
            Every coconut carries more than its fruit. Its husk, dense with
            natural fibre, is the raw material at the heart of Samarthya.
          </p>
        </div>

        <ul className="grid gap-12 md:grid-cols-3 md:gap-6 lg:gap-10">
          {materials.map((m, i) => (
            <li key={m.name} className={cn("flex flex-col gap-6", i === 1 && "md:mt-24", i === 2 && "md:mt-12")}>
              {m.current ? (
                <div className="relative aspect-[4/3] overflow-hidden bg-forest-950 md:aspect-[3/4] ring-1 ring-line-gold ring-inset">
                  <div aria-hidden className="absolute inset-0 bg-[radial-gradient(closest-side,rgb(198_164_119/0.18),transparent)]" />
                  <ChipsIllustration id="materials" className="relative scale-125" />
                </div>
              ) : (
                <Photo
                  image={i === 0 ? images.huskDark : images.coirFibre}
                  sizes="(min-width: 768px) 30vw, 92vw"
                  aspect="aspect-[4/3] md:aspect-[3/4]"
                />
              )}
              <div className="flex flex-col gap-3">
                <p className={cn("eyebrow", m.current ? "text-gold-400" : "text-ink-subtle")}>
                  {String(i + 1).padStart(2, "0")} · {m.tag}
                </p>
                <h3 className="text-h3">{m.name}</h3>
                <p className="text-ink-muted">{m.text}</p>
              </div>
            </li>
          ))}
        </ul>

        <figure className="flex flex-col gap-4">
          <Photo
            image={images.huskPile}
            sizes="(min-width: 1440px) 1312px, 92vw"
            aspect="aspect-[16/10] md:aspect-[21/9]"
          />
          <figcaption className="flex flex-col justify-between gap-2 text-small text-ink-subtle sm:flex-row">
            <span>Coconut husk, a natural by-product of the coconut. Illustrative image.</span>
            <span>Other coconut-derived materials may be added as Samarthya&rsquo;s range develops.</span>
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}
