import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

type SectionStubProps = {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
};

/**
 * TEMPORARY — keeps navigation anchors functional until each section is
 * built in Phase 4. Delete once all sections exist.
 */
export function SectionStub({ id, index, eyebrow, title }: SectionStubProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="flex min-h-[70svh] items-center border-t border-line py-section"
    >
      <Container>
        <SectionHeading
          id={`${id}-title`}
          index={index}
          eyebrow={eyebrow}
          title={title}
          description="Section in development."
        />
      </Container>
    </section>
  );
}
