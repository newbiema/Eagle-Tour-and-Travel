import { StructuredData } from "@/components/StructuredData";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Destinations } from "@/components/sections/Destinations";
import { FAQSection } from "@/components/sections/FAQ";
import { Hero } from "@/components/sections/Hero";
import { Testimonials } from "@/components/sections/Testimonials";
import { TourPackages } from "@/components/sections/TourPackages";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";

export default function Home() {
  return (
    <>
      <StructuredData />
      <Header />
      <main>
        <Hero />
        <About />
        <TourPackages />
        <Destinations />
        <WhyChooseUs />
        <Testimonials />
        <FAQSection />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
