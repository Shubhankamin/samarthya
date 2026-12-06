import { ChipsIllustration } from "@/components/illustrations/ChipsIllustration";
import { Container } from "@/components/ui/Container";
import { Photo } from "@/components/ui/Photo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { images, type StockImage } from "@/lib/images";

// CONCEPTUAL stages from the brief — not verified factory operations.
const stages: { name: string; text: string; image?: StockImage }[] = [
  { name: "Natural resources", text: "Coconuts and their husks, a natural by-product of the coconut.", image: images.coconutFarm },
  { name: "Raw material preparation", text: "Husks are collected and prepared for processing.", image: images.huskPile },
  { name: "Processing", text: "The fibrous outer layer of the husk is cut into pieces.", image: images.huskDark },
  { name: "Refinement", text: "Pieces are sorted and refined for consistent quality.", image: images.coirFibre },
  { name: "Finished product", text: "Coco Husk Chips, ready for horticultural use." },
];

/** Husk-to-chip journey. Replace with the confirmed process when supplied. */
export function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="relative border-t border-line py-section">
      <Container className="flex flex-col gap-16 md:gap-20">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHeading id="process-title" index="05" eyebrow="The process" title="From husk to chip." className="lg:col-span-7" />
          <p className="max-w-copy text-ink-muted lg:col-span-5">
            A conceptual overview of how coconut husk becomes a finished growing
            medium. Samarthya&rsquo;s actual process will be shown once confirmed.
          </p>
        </div>

        <ol className="relative grid gap-12 md:grid-cols-5 md:gap-5">
          {/* Connecting line: vertical on mobile, horizontal on desktop */}
          <span aria-hidden className="absolute top-0 bottom-0 left-[1.125rem] w-px bg-line md:top-[1.125rem] md:right-0 md:bottom-auto md:left-0 md:h-px md:w-auto" />

          {stages.map((s, i) => (
            <li key={s.name} className="relative flex gap-6 md:flex-col md:gap-6">
              <span className="relative z-10 flex size-9 shrink-0 items-center justify-center rounded-full border border-line-gold bg-canvas text-small text-gold-400 tabular-nums">
                {i + 1}
              </span>
              <div className="flex flex-1 flex-col gap-4">
                {s.image ? (
                  <Photo image={s.image} sizes="(min-width: 768px) 18vw, 80vw" aspect="aspect-[4/3] md:aspect-[3/4]" />
                ) : (
                  <div className="relative aspect-[4/3] overflow-hidden bg-forest-900 ring-1 ring-line-gold ring-inset md:aspect-[3/4]">
                    <ChipsIllustration id="process" className="scale-150" />
                  </div>
                )}
                <h3 className="font-sans text-body font-semibold text-ivory-100">{s.name}</h3>
                <p className="text-small text-ink-muted">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
