import { Container } from "@/components/ui/Container";
import { site } from "@/lib/site";

/**
 * Temporary holding page — replaced by the full homepage in Phase 2.
 * Design tokens and UI primitives can be reviewed at /design-system.
 */
export default function Home() {
  return (
    <main id="main" className="relative flex min-h-dvh items-center">
      <div aria-hidden className="grain absolute inset-0" />
      <Container className="relative flex flex-col gap-8">
        <p className="eyebrow text-gold-400">{site.tagline.join(" · ")}</p>
        <h1 className="text-display">
          <span className="text-metallic">{site.name}</span>
        </h1>
        <p className="max-w-copy text-lead text-ink-muted">{site.description}</p>
      </Container>
    </main>
  );
}
