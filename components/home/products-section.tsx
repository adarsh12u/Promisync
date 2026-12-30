import { products } from "@/content/products";
import { ProductFeature } from "@/components/products/product-feature";
import { SectionIntro } from "@/components/shared/section-intro";
import { Reveal } from "@/components/ui/reveal";
import { Container } from "@/components/ui/section";

export function ProductsSection() {
  return (
    <section id="products" className="border-b border-border py-16 md:py-24">
      <Container className="flex flex-col gap-8">
        <SectionIntro
          title="Our own products."
          description="Alongside our work for clients, we create products of our own."
        />
        {products.map((product) => (
          <Reveal key={product.slug}>
            <ProductFeature product={product} />
          </Reveal>
        ))}
      </Container>
    </section>
  );
}
