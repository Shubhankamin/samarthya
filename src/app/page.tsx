import { IntroLoader } from "@/components/animations/IntroLoader";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Growth } from "@/components/sections/Growth";
import { Hero } from "@/components/sections/Hero";
import { Materials } from "@/components/sections/Materials";
import { Process } from "@/components/sections/Process";
import { ProductShowcase } from "@/components/sections/ProductShowcase";
import { Solutions } from "@/components/sections/Solutions";

export default function Home() {
  return (
    <>
      <IntroLoader />
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Materials />
        <ProductShowcase />
        <Solutions />
        <Process />
        <Growth />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
