import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/content/products";
import { enquiryHref } from "@/lib/enquiry";
import { AiShowcase } from "@/components/products/ai-showcase";
import { BookDesigner } from "@/components/products/book-designer";
import { ProductBanner } from "@/components/products/product-banner";
import { FaqList } from "@/components/shared/faq-list";
import { MaterialIcon } from "@/components/shared/material-icon";
import { SectionIntro } from "@/components/shared/section-intro";
import { Button } from "@/components/ui/button";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/reveal";
import { Container } from "@/components/ui/section";

export function ProductDetail({ product }: { product: Product }) {
  const enquiry = enquiryHref(product.slug);
  const [featured] = product.occasions;

  return (
    <>
      {/* On laptops, fills the screen below the 65px header; capped on tall monitors. */}
      <section className="border-b border-border py-10 md:py-16 lg:min-h-[min(calc(100svh-65px),40rem)] lg:pt-[max(2rem,calc(12svh-28px))]">
        <Container className="grid items-center gap-8 lg:grid-cols-12 lg:items-start">
          <div className="animate-rise flex flex-col items-start gap-5 lg:col-span-6">
            <p className="text-sm font-semibold text-brand-secondary">
              {product.name} · {product.category}
            </p>
            <h1 className="text-balance text-[32px] font-bold leading-[38px] tracking-[-0.75px] text-text-primary md:text-[56px] md:leading-[62px] md:tracking-[-1.5px]">
              {product.headline}
            </h1>
            <p className="max-w-prose text-pretty text-lg leading-7 text-text-secondary">
              {product.description}
            </p>
            <div className="flex flex-wrap gap-4 pt-1">
              <Button href="#designs">Browse Designs</Button>
              <Button href={enquiry} variant="secondary">
                Ask About {product.name}
              </Button>
            </div>
          </div>
          <figure className="animate-rise overflow-hidden rounded-xl border border-border bg-bg-card shadow-xs [animation-delay:150ms] lg:col-span-6">
            <Image
              src={product.image.src}
              alt={product.image.alt}
              width={1200}
              height={825}
              preload
              fetchPriority="high"
              sizes="(min-width: 1240px) 580px, (min-width: 1024px) 50vw, 100vw"
              className="aspect-[16/11] w-full object-cover"
            />
            <figcaption className="border-t border-border px-6 py-4 text-sm font-semibold text-brand-primary">
              {product.tags.join(" · ")}
            </figcaption>
          </figure>
        </Container>
      </section>

      <section className="border-b border-border bg-bg-secondary py-12 md:py-20">
        <Container className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
          <Reveal className="overflow-hidden rounded-xl border border-border shadow-xs">
            <Image
              src={product.story.image.src}
              alt={product.story.image.alt}
              width={1200}
              height={825}
              sizes="(min-width: 1240px) 564px, (min-width: 1024px) 50vw, 100vw"
              className="aspect-[3/2] w-full object-cover"
            />
          </Reveal>
          <Reveal className="flex max-w-prose flex-col gap-4">
            <h2 className="text-balance text-2xl font-semibold leading-[30px] tracking-[-0.25px] text-text-primary md:text-[34px] md:leading-10 md:tracking-[-0.5px]">
              {product.story.title}
            </h2>
            {product.story.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-pretty text-lg leading-7 text-text-secondary"
              >
                {paragraph}
              </p>
            ))}
          </Reveal>
        </Container>
      </section>

      <section
        id="how-it-works"
        className="border-b border-border py-12 md:py-20"
      >
        <Container className="flex flex-col gap-8">
          <SectionIntro
            title="From phone to photobook in three steps."
            description="Simple enough for your first book, with room to be as creative as you like."
          />
          <Stagger className="grid items-stretch gap-6 md:grid-cols-3">
            {product.steps.map((step, index) => (
              <StaggerItem
                key={step.title}
                className="flex flex-col gap-3 rounded-xl border border-border bg-bg-card p-6 shadow-xs"
              >
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-primary text-sm font-bold text-on-brand"
                >
                  {index + 1}
                </span>
                <h3 className="text-xl font-semibold leading-7 tracking-[-0.15px] text-text-primary">
                  {step.title}
                </h3>
                <p className="text-pretty text-[15px] leading-6 text-text-secondary">
                  {step.description}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <section
        id="designs"
        className="border-b border-border bg-bg-secondary py-12 md:py-20"
      >
        <Container className="flex flex-col gap-8">
          <SectionIntro
            title="A story for every occasion."
            description="Choose one to see its designs and try them with your own photos."
          />
          <Stagger className="grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {product.occasions.map((occasion) => (
              <StaggerItem
                key={occasion.slug}
                className="group relative overflow-hidden rounded-xl border border-border bg-bg-card shadow-xs transition-colors focus-within:border-brand-primary hover:border-brand-primary"
              >
                <Image
                  src={occasion.image.src}
                  alt={occasion.image.alt}
                  width={1200}
                  height={825}
                  sizes="(min-width: 1240px) 220px, (min-width: 1024px) 20vw, (min-width: 640px) 50vw, 100vw"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="flex flex-col gap-1.5 p-6">
                  <h3 className="text-lg font-semibold leading-7 text-text-primary">
                    <Link
                      href={`/products/${product.slug}/${occasion.slug}`}
                      className="after:absolute after:inset-0 group-hover:text-brand-primary"
                    >
                      {occasion.title}
                    </Link>
                  </h3>
                  <p className="text-pretty text-[15px] leading-6 text-text-secondary">
                    {occasion.description}
                  </p>
                  <p className="pt-1 text-sm font-semibold text-brand-primary">
                    {occasion.designs.length} designs
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <section
        id="try-it"
        className="border-b border-border py-12 md:py-20"
      >
        <Container className="flex flex-col gap-8">
          <SectionIntro
            title="Try it now."
            description="Change the words, the colour, and the photos, and watch the book change with you."
          />
          <Reveal className="overflow-hidden rounded-3xl border border-border bg-bg-card shadow-xs">
            <BookDesigner
              id="try"
              product={product.slug}
              occasion={featured.title}
              design={featured.designs[0]}
              samplePhotos={featured.designs.map(({ photo }) => photo)}
              formats={product.range.map(({ title }) => title)}
            />
          </Reveal>
        </Container>
      </section>

      <AiShowcase ai={product.ai} />

      <section className="border-b border-border py-12 md:py-20">
        <Container className="flex flex-col gap-8">
          <SectionIntro
            title="Choose how to tell it."
            description="Different formats for different stories."
          />
          <Stagger className="grid items-stretch gap-6 md:grid-cols-2">
            {product.range.map((item) => (
              <StaggerItem
                key={item.title}
                className="flex flex-col gap-1.5 rounded-xl border border-border border-l-4 border-l-brand-primary bg-bg-card p-6 shadow-xs"
              >
                <h3 className="text-lg font-semibold leading-7 text-text-primary">
                  {item.title}
                </h3>
                <p className="text-pretty text-[15px] leading-6 text-text-secondary">
                  {item.description}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
          <Stagger className="grid gap-6 border-t border-border pt-8 md:grid-cols-3">
            {product.reasons.map((reason) => (
              <StaggerItem key={reason.title} className="flex gap-3">
                <MaterialIcon
                  name="check_circle"
                  className="mt-0.5 h-6 w-6 shrink-0 text-brand-primary"
                />
                <div className="flex flex-col gap-1">
                  <h3 className="text-base font-semibold leading-7 text-text-primary">
                    {reason.title}
                  </h3>
                  <p className="text-pretty text-[15px] leading-6 text-text-secondary">
                    {reason.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <section className="border-b border-border bg-bg-secondary py-12 md:py-20">
        <Container className="grid items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionIntro
              title="Common questions."
              description="Want to know something else? Book a consultation and we will help."
            />
          </div>
          <div className="lg:col-span-8">
            <FaqList faqs={product.faqs} />
          </div>
        </Container>
      </section>

      <ProductBanner
        title="What is your kissa?"
        description="Book a consultation and tell us about the story you want to print."
        href={enquiry}
        action={`Ask About ${product.name}`}
      />
    </>
  );
}
