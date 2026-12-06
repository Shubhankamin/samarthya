import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "Image credits",
  description: "Attribution for photography used on the Samarthya website.",
};

export default function CreditsPage() {
  return (
    <main id="main" className="py-section">
      <Container className="flex flex-col gap-12">
        <Link href="/" className="flex items-center gap-2 self-start text-small text-ink-muted transition-colors hover:text-gold-300">
          <ArrowLeft aria-hidden strokeWidth={1.5} className="size-4" /> Back to home
        </Link>
        <SectionHeading
          as="h1"
          eyebrow="Attribution"
          title="Image credits"
          description="Photography on this site is temporary, illustrative stock imagery from Wikimedia Commons. It does not depict Samarthya's products, facilities or operations."
        />
        <ul className="divide-y divide-line border-y border-line">
          {Object.values(images).map((img) => (
            <li key={img.src} className="grid gap-2 py-5 text-small md:grid-cols-[1fr_auto] md:gap-8">
              <p className="text-ivory-100">{img.alt}</p>
              <p className="text-ink-muted">
                <a href={img.credit.source} target="_blank" rel="noopener noreferrer" className="underline decoration-line-strong underline-offset-4 hover:text-gold-300">
                  {img.credit.author}
                </a>
                {" · "}
                {img.credit.licenseUrl ? (
                  <a href={img.credit.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline decoration-line-strong underline-offset-4 hover:text-gold-300">
                    {img.credit.license}
                  </a>
                ) : (
                  img.credit.license
                )}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </main>
  );
}
