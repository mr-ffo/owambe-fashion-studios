import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { LookbookSection } from "@/components/LookbookSection";
import { ServicesSection } from "@/components/ServicesSection";
import { StyleFinderQuiz } from "@/components/StyleFinderQuiz";
import { ProcessSection } from "@/components/ProcessSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { SocialSection } from "@/components/SocialSection";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { AtelierLoader } from "@/components/AtelierLoader";

export default function HomePage() {
  return (
    <>
      <AtelierLoader />
      <Header />
      <main>
        <Hero />
        <LookbookSection />
        <ServicesSection />
        <StyleFinderQuiz />
        <ProcessSection />
        <TestimonialsSection />
        <SocialSection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
