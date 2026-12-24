import { ArchitectureSection } from "@/components/ArchitectureSection";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import {
  CtaSection,
  ProblemSection,
  ResearchSection,
  RoadmapSection,
  SolutionSection,
  TeamSection,
  TechStackSection,
} from "@/components/Sections";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <HeroSection />
        <ProblemSection />
        <SolutionSection />
        <HowItWorksSection />
        <ArchitectureSection />
        <TechStackSection />
        <ResearchSection />
        <RoadmapSection />
        <TeamSection />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
