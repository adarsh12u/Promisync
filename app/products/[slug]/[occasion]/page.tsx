import { notFound } from "next/navigation";
import { createMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema } from "@/lib/seo/structured-data";
import { JsonLd } from "@/components/seo/json-ld";
import { siteConfig } from "@/lib/config/site";
import { getProductBySlug, products } from "@/content/products";
import { OccasionDetail } from "@/components/products/occasion-detail";

type Props = { params: Promise<{ slug: string; occasion: string }> };

async function findOccasion(params: Props["params"]) {
  const { slug, occasion: occasionSlug } = await params;
  const product = getProductBySlug(slug);
  const occasion = product?.occasions.find(({ slug }) => slug === occasionSlug);
  return product && occasion ? { product, occasion } : undefined;
}

export async function generateStaticParams() {
  return products.flatMap((product) =>
    product.occasions.map((occasion) => ({
      slug: product.slug,
      occasion: occasion.slug,
    }))
  );
}

export async function generateMetadata({ params }: Props) {
  const found = await findOccasion(params);
  if (!found) return {};
  const { product, occasion } = found;

  return createMetadata({
    title: `${occasion.title} Photobook Designs: ${product.name} — Promisync`,
    description: occasion.intro,
    path: `/products/${product.slug}/${occasion.slug}`,
  });
}

export default async function OccasionPage({ params }: Props) {
  const found = await findOccasion(params);
  if (!found) notFound();
  const { product, occasion } = found;
  const productUrl = `${siteConfig.url}/products/${product.slug}`;

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.url },
          { name: "Products", url: `${siteConfig.url}/products` },
          { name: product.name, url: productUrl },
          { name: occasion.title, url: `${productUrl}/${occasion.slug}` },
        ])}
      />
      <OccasionDetail product={product} occasion={occasion} />
    </>
  );
}
