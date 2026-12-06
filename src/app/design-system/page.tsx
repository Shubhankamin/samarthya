import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * Internal reference for design tokens and UI primitives.
 * Not linked from the site and excluded from search indexing.
 */
export const metadata: Metadata = {
  title: "Design System",
  robots: { index: false, follow: false },
};

const swatches = [
  { group: "Forest", items: [
    ["forest-975", "bg-forest-975"],
    ["forest-950 · brand", "bg-forest-950"],
    ["forest-900", "bg-forest-900"],
    ["forest-850", "bg-forest-850"],
    ["forest-800 · brand", "bg-forest-800"],
    ["forest-700", "bg-forest-700"],
    ["forest-600", "bg-forest-600"],
  ] },
  { group: "Gold", items: [
    ["gold-200", "bg-gold-200"],
    ["gold-300", "bg-gold-300"],
    ["gold-400 · brand", "bg-gold-400"],
    ["gold-500", "bg-gold-500"],
    ["gold-600", "bg-gold-600"],
  ] },
  { group: "Husk", items: [
    ["husk-800", "bg-husk-800"],
    ["husk-700", "bg-husk-700"],
    ["husk-600", "bg-husk-600"],
    ["husk-500 · husk", "bg-husk-500"],
    ["husk-400", "bg-husk-400"],
    ["husk-300", "bg-husk-300"],
    ["husk-200 · coir", "bg-husk-200"],
  ] },
  { group: "Ivory", items: [
    ["ivory-50", "bg-ivory-50"],
    ["ivory-100 · brand", "bg-ivory-100"],
    ["ivory-300", "bg-ivory-300"],
    ["ivory-500", "bg-ivory-500"],
  ] },
] as const;

const typeScale = [
  ["display", "text-display font-serif", "Nature's Resources"],
  ["h1", "text-h1 font-serif", "Engineered for Growth"],
  ["h2", "text-h2 font-serif", "From husk to material"],
  ["h3", "text-h3 font-serif", "Coco Husk Chips"],
  ["h4", "text-h4 font-sans font-medium", "Aeration and drainage"],
  ["lead", "text-lead text-ink-muted", "Transforming coconut-derived resources into valuable materials."],
  ["body", "text-body text-ink-muted", "Coco Husk Chips are small pieces extracted from the fibrous outer layer of coconut husks."],
  ["small", "text-small text-ink-subtle", "Placeholder — awaiting client confirmation."],
  ["eyebrow", "eyebrow text-gold-400", "Materials · Solutions · Growth"],
] as const;

export default function DesignSystemPage() {
  return (
    <main id="main" className="py-section">
      <Container className="flex flex-col gap-32">
        <SectionHeading
          as="h1"
          index="00"
          eyebrow="Internal reference"
          title={<>Design <em className="text-metallic">system</em></>}
          description="Tokens and primitives for the Samarthya website. Colours, type and components here are the single source of truth for every section."
        />

        <section aria-labelledby="ds-colour" className="flex flex-col gap-12">
          <h2 id="ds-colour" className="text-h3">Colour</h2>
          {swatches.map(({ group, items }) => (
            <div key={group} className="flex flex-col gap-4">
              <p className="eyebrow text-ink-subtle">{group}</p>
              <ul className="grid grid-cols-2 gap-px bg-line sm:grid-cols-4 lg:grid-cols-7">
                {items.map(([label, cls]) => (
                  <li key={label} className="flex flex-col bg-canvas">
                    <span className={`aspect-[4/3] ${cls}`} />
                    <span className="p-3 text-small text-ink-muted">{label}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section aria-labelledby="ds-type" className="flex flex-col gap-12">
          <h2 id="ds-type" className="text-h3">Typography</h2>
          <p className="max-w-copy text-ink-muted">
            Cormorant Garamond for editorial display, Manrope for body and
            interface. Sizes are fluid between 360px and 1440px viewports.
          </p>
          <dl className="flex flex-col divide-y divide-line border-y border-line">
            {typeScale.map(([name, cls, sample]) => (
              <div key={name} className="grid gap-4 py-8 md:grid-cols-[8rem_1fr] md:items-baseline">
                <dt className="eyebrow text-ink-subtle">{name}</dt>
                <dd className={cls}>{sample}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="ds-components" className="flex flex-col gap-12">
          <h2 id="ds-components" className="text-h3">Components</h2>
          <div className="flex flex-wrap items-center gap-8">
            <Button href="#ds-components" arrow>Enquire now</Button>
            <Button href="#ds-components" variant="outline">Explore materials</Button>
            <Button href="#ds-components" variant="link" arrow>View product</Button>
            <Button disabled>Disabled</Button>
          </div>
          <div className="rule-gold" />
          <div className="relative overflow-hidden bg-surface p-10 md:p-16">
            <div aria-hidden className="grain absolute inset-0" />
            <SectionHeading
              index="05"
              eyebrow="Featured product"
              title="Coco Husk Chips"
              description="Section heading on a secondary surface, with grain texture overlay."
              className="relative"
            />
          </div>
        </section>
      </Container>
    </main>
  );
}
