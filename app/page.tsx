import HeroSectionElite from "@/components/sections/HeroSectionElite";
import ServicesElite from "@/components/sections/ServicesElite";
import TrustSignals from "@/components/sections/TrustSignals";
import PortfolioShowcase from "@/components/sections/PortfolioShowcase";
import TestimonialsElite from "@/components/sections/TestimonialsElite";
import { CTASection } from "@/components/sections/CTASection";

export default function Home() {
  return (
    <>
      <HeroSectionElite />
      <ServicesElite />
      <TrustSignals />
      <PortfolioShowcase />
      <TestimonialsElite />
      <CTASection />
    </>
  );
}

