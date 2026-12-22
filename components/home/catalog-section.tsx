import { CatalogTabs } from "@/components/home/catalog-tabs";
import { Reveal } from "@/components/ui/reveal";
import { Container } from "@/components/ui/section";

export function CatalogSection() {
  return (
    <section
      id="catalog"
      className="border-b border-border bg-bg-secondary py-16 md:py-24"
    >
      <Container className="flex flex-col gap-8">
        <Reveal className="flex max-w-prose flex-col gap-2">
          <h2 className="text-balance text-[28px] font-semibold leading-[34px] tracking-[-0.5px] text-text-primary md:text-[40px] md:leading-[46px] md:tracking-[-1px]">
            IT services and product domains we build in.
          </h2>
          <p className="text-pretty text-[15px] leading-6 text-text-secondary">
            Explore the core IT services we deliver and the industry and software
            domains we engineer—from e-commerce and healthcare to RAG systems,
            AI browser extensions, and mobile apps.
          </p>
        </Reveal>
        <CatalogTabs />
      </Container>
    </section>
  );
}
