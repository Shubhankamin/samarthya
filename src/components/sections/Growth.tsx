import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { images } from "@/lib/images";

// Direction and intent only — no impact figures or certifications until verified.
const points = [
  { name: "Value from by-products", text: "Finding value in coconut husk, a natural by-product of the coconut." },
  { name: "Responsible resource use", text: "Making careful, considered use of natural coconut resources." },
  { name: "Material innovation", text: "Exploring the wider potential of coconut-derived materials." },
  { name: "Long-term growth", text: "Building steadily, from a first product toward a broader range." },
];

/** Growth and sustainability storytelling over full-bleed plantation imagery. */
export function Growth() {
  return (
    <section id="growth" aria-labelledby="growth-title" className="relative isolate overflow-hidden border-t border-line">
      <div aria-hidden className="absolute inset-0 -z-10">
        <Image src={images.palmCanopy.src} alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-forest-950/70" />
        <div className="absolute inset-0 bg-linear-to-b from-forest-950 via-forest-950/40 to-forest-950" />
      </div>

      <Container className="flex min-h-[90svh] flex-col justify-center gap-16 py-section">
        <SectionHeading
          id="growth-title"
          index="06"
          eyebrow="Growth & sustainability"
          title={
            <>
              Value from every part of the <em className="text-metallic">coconut.</em>
            </>
          }
          description="Samarthya's direction: create lasting value from natural coconut resources, responsibly and over the long term."
          className="[&_h2]:max-w-[18ch]"
        />

        <ul className="grid gap-px border-y border-line-strong bg-line-strong sm:grid-cols-2 lg:grid-cols-4">
          {points.map((p, i) => (
            <li key={p.name} className="flex flex-col gap-3 bg-forest-950/80 p-6 backdrop-blur-sm lg:p-8">
              <span className="eyebrow text-gold-400 tabular-nums">0{i + 1}</span>
              <h3 className="text-h4 font-serif text-ivory-100">{p.name}</h3>
              <p className="text-small text-ink-muted">{p.text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
