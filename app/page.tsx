import { LandingHero } from "@/components/home/landing-hero";
import { CatalogSection } from "@/components/home/catalog-section";
import { ProductsSection } from "@/components/home/products-section";
import { IndustryStacks } from "@/components/home/industry-stacks";
import { SeoSection } from "@/components/home/seo-section";
import { FinalCTA } from "@/components/home/final-cta";

export default function HomePage() {
  return (
    <>
      <LandingHero />
      <CatalogSection />
      <ProductsSection />
      <IndustryStacks />
      <SeoSection />
      <FinalCTA
        title="Ready to build, fix, or secure your systems?"
        description="Talk directly to a senior Promisync engineer, with no sales scripts. Leave with a clear plan for your new product, cloud migration, or security."
        secondary={null}
      />
    </>
  );
}
