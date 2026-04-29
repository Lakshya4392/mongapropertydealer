import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { InfoSection } from "@/components/InfoSection";
import { ExperienceCategories } from "@/components/ExperienceCategories";
import { StatsSection } from "@/components/StatsSection";
import { ListingsGrid } from "@/components/ListingsGrid";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/layout/footer";
import { ScrollReveal } from "@/components/ScrollReveal";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <ScrollReveal animation="up" delay={200}>
        <InfoSection />
      </ScrollReveal>
      <ScrollReveal animation="blur">
        <ExperienceCategories />
      </ScrollReveal>
      <StatsSection />
      <ScrollReveal animation="up">
        <ListingsGrid />
      </ScrollReveal>
      <ScrollReveal animation="blur">
        <ContactSection />
      </ScrollReveal>
      <Footer />
    </main>
  );
}
