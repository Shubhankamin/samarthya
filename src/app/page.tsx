import { IntroLoader } from "@/components/animations/IntroLoader";
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { SectionStub } from "@/components/sections/SectionStub";

export default function Home() {
  return (
    <>
      <IntroLoader />
      <Navbar />
      <main id="main">
        <Hero />
        {/* Temporary stubs — replaced section by section in Phase 4 */}
        <SectionStub id="about" index="01" eyebrow="About" title="About Samarthya" />
        <SectionStub id="materials" index="02" eyebrow="Materials" title="Coconut-derived materials" />
        <SectionStub id="solutions" index="03" eyebrow="Solutions" title="Applications" />
        <SectionStub id="growth" index="04" eyebrow="Growth" title="Growth & sustainability" />
        <SectionStub id="contact" index="05" eyebrow="Contact" title="Let's create value from nature" />
      </main>
    </>
  );
}
