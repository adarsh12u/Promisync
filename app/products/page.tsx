import { createMetadata } from "@/lib/seo/metadata";
import { products } from "@/content/products";
import { ProductFeature } from "@/components/products/product-feature";
import { FinalCTA } from "@/components/home/final-cta";
import { Container } from "@/components/ui/section";

export const metadata = createMetadata({
  title: "Our Products — Promisync",
  description:
    "Products created by Promisync, including Kissa, which turns your photos into printed photobooks and keepsakes.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <>
      <section className="border-b border-border py-10 md:py-12">
        <Container className="flex flex-col gap-8">
          <div className="animate-rise flex max-w-prose flex-col gap-2">
            <h1 className="text-balance text-[32px] font-bold leading-[38px] tracking-[-0.75px] text-text-primary md:text-[44px] md:leading-[50px] md:tracking-[-1px]">
              Products we create.
            </h1>
            <p className="text-pretty text-lg leading-7 text-text-secondary">
              Alongside our work for clients, we create products of our own.
            </p>
          </div>
          {products.map((product, index) => (
            <ProductFeature
              key={product.slug}
              product={product}
              preload={index === 0}
            />
          ))}
        </Container>
      </section>
      <FinalCTA
        title="Have a product idea of your own?"
        description="We build products for clients too. Tell us your idea and we will help you plan the next step."
      />
    </>
  );
}
