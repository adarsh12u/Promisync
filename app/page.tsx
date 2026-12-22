import { LandingHero } from "@/components/home/landing-hero";
import { CatalogSection } from "@/components/home/catalog-section";
import { IndustryStacks } from "@/components/home/industry-stacks";
import { FinalCTA } from "@/components/home/final-cta";

export default function HomePage() {
  return (
    <>
      <LandingHero />
      <CatalogSection />
      <IndustryStacks />
      <FinalCTA
        title="Ready to harden your infrastructure?"
        description="Meet directly with a Promisync principal architect—no sales scripts. Leave with a concrete migration, security, or product rollout plan."
        secondary={{
          label: "View SLA Terms",
          href: "/#sla",
          icon: "description",
        }}
      />
    </>
  );
}
