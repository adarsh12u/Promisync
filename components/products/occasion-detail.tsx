import Link from "next/link";
import type { Product } from "@/content/products";
import type { Occasion } from "@/content/kissa-occasions";
import { kissaAlbums } from "@/content/kissa-albums";
import { enquiryHref } from "@/lib/enquiry";
import { AlbumViewer } from "@/components/products/album-viewer";
import { DesignGallery } from "@/components/products/design-gallery";
import { ProductBanner } from "@/components/products/product-banner";
import { SectionIntro } from "@/components/shared/section-intro";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/reveal";
import { Container } from "@/components/ui/section";

export function OccasionDetail({
  product,
  occasion,
}: {
  product: Product;
  occasion: Occasion;
}) {
  const album = kissaAlbums[occasion.slug];

  return (
    <>
      <section className="border-b border-border py-10 md:py-12">
        <Container className="flex flex-col gap-8">
          <div className="animate-rise flex max-w-3xl flex-col gap-4">
            <p className="text-sm font-semibold text-brand-secondary">
              {product.name} · {occasion.title}
            </p>
            <h1 className="text-balance text-[32px] font-bold leading-[38px] tracking-[-0.75px] text-text-primary md:text-[44px] md:leading-[50px] md:tracking-[-1px]">
              {occasion.headline}
            </h1>
            <p className="max-w-prose text-pretty text-lg leading-7 text-text-secondary">
              {occasion.intro}
            </p>
          </div>
          <nav aria-label="Occasions" className="flex flex-wrap gap-2">
            {product.occasions.map(({ slug, title }) => (
              <Link
                key={slug}
                href={`/products/${product.slug}/${slug}`}
                aria-current={slug === occasion.slug ? "page" : undefined}
                className="rounded-full border border-border bg-bg-card px-4 py-1.5 text-sm font-semibold text-text-secondary transition-colors hover:border-brand-primary hover:text-text-primary aria-[current=page]:border-brand-primary aria-[current=page]:bg-brand-primary aria-[current=page]:text-on-brand"
              >
                {title}
              </Link>
            ))}
          </nav>
          <DesignGallery
            product={product.slug}
            occasion={occasion.title}
            designs={occasion.designs}
            formats={product.range.map(({ title }) => title)}
          />
        </Container>
      </section>

      {album && (
        <section className="border-b border-border bg-bg-secondary py-12 md:py-20">
          <Container className="flex flex-col gap-8">
            <SectionIntro
              title="Look inside a sample album."
              description={album.description}
            />
            <Reveal>
              <AlbumViewer album={album} />
            </Reveal>
          </Container>
        </section>
      )}

      <section className="border-b border-border py-12 md:py-20">
        <Container className="flex flex-col gap-8">
          <SectionIntro
            title="Not sure what to put inside?"
            description="Here is a simple order that works well. Use it, change it, or start from scratch."
          />
          <Stagger className="grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {occasion.chapters.map((chapter, index) => (
              <StaggerItem
                key={chapter.title}
                className="flex flex-col gap-1.5 rounded-xl border border-border bg-bg-card p-6 shadow-xs"
              >
                <p className="text-sm font-semibold text-brand-secondary">
                  Part {index + 1}
                </p>
                <h3 className="text-lg font-semibold leading-7 text-text-primary">
                  {chapter.title}
                </h3>
                <p className="text-pretty text-[15px] leading-6 text-text-secondary">
                  {chapter.description}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal className="rounded-xl border border-border border-l-4 border-l-brand-primary bg-bg-card p-6 shadow-xs">
            <p className="text-pretty text-base leading-7 text-text-secondary">
              <strong className="font-semibold text-text-primary">
                Photo tip:
              </strong>{" "}
              {occasion.tip}
            </p>
          </Reveal>
        </Container>
      </section>

      <ProductBanner
        title="Have something else in mind?"
        description="Tell us about your photos and your idea, and we will help you plan a design around them."
        href={enquiryHref(product.slug, { occasion: occasion.title })}
        action={`Ask About ${product.name}`}
      />
    </>
  );
}
