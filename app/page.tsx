import { Hero } from "@/components/hero/hero";
import { CapabilityStrip } from "@/components/home/capability-strip";
import { ServicesSection } from "@/components/home/services-section";
import { ProcessSection } from "@/components/home/process-section";
import { TechnologiesSection } from "@/components/home/technologies-section";
import { SolutionsSection } from "@/components/home/solutions-section";
import { IndustriesSection } from "@/components/home/industries-section";
import { WorkSection } from "@/components/home/work-section";
import {
  WhyPromisyncSection,
  EngagementModelsSection,
  TrustPrinciplesSection,
  AboutSection,
  ValuesSection,
} from "@/components/home/about-sections";
import { InsightsPreviewSection } from "@/components/home/insights-preview";
import { FAQSection } from "@/components/home/faq-section";
import { FinalCTA } from "@/components/home/final-cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <CapabilityStrip />
      <ServicesSection />
      <TechnologiesSection />
      <ProcessSection />
      <SolutionsSection />
      <IndustriesSection />
      <WorkSection />
      <WhyPromisyncSection />
      <EngagementModelsSection />
      <TrustPrinciplesSection />
      <AboutSection />
      <ValuesSection />
      <InsightsPreviewSection />
      <FAQSection />
      <FinalCTA />
    </>
  );
}
