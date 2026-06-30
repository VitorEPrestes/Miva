import { HeroSection } from "@/components/marketing/HeroSection";
import { ServiceTabs } from "@/components/marketing/ServiceTabs";
import { ProcessInteractive } from "@/components/marketing/ProcessInteractive";
import { BenefitsAccordion } from "@/components/marketing/BenefitsAccordion";
import { CtaSection } from "@/components/marketing/CtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServiceTabs />
      <ProcessInteractive />
      <BenefitsAccordion />
      <CtaSection />
    </>
  );
}
