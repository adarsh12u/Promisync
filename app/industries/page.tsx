import Image from "next/image";
import { createMetadata } from "@/lib/seo/metadata";
import { industries } from "@/content/industries";
import { IndustryCard } from "@/components/industries/industry-card";
import { MaterialIcon } from "@/components/shared/material-icon";
import { Button } from "@/components/ui/button";
import { Stagger, StaggerItem } from "@/components/ui/reveal";
import { Container } from "@/components/ui/section";
import { FinalCTA } from "@/components/home/final-cta";

export const metadata = createMetadata({
  title: "Industries — Promisync",
  description:
    "Areas we can build for — healthcare, fintech, e-commerce, SaaS, logistics, education, and more.",
  path: "/industries",
});

const heroIndustries = industries.filter((industry) =>
  ["healthcare", "ecommerce", "logistics", "education"].includes(industry.slug)
);

const heroPoints = [
  "Designed around how your team already works",
  "Connects with the tools you use today",
  "Start with one feature and add more as you grow",
];

export default function IndustriesPage() {
  return (
    <>
      {/* On laptops, fills the screen below the 65px header; capped on tall monitors. */}
      <section className="border-b border-border bg-bg-secondary py-10 md:py-16 lg:min-h-[min(calc(100svh-65px),40rem)] lg:pt-[max(2rem,calc(12svh-28px))]">
        <Container className="grid items-center gap-8 lg:grid-cols-12 lg:items-start">
          <div className="animate-rise flex flex-col items-start gap-6 lg:col-span-6 lg:justify-between lg:self-stretch">
            <h1 className="text-balance text-[32px] font-bold leading-[38px] tracking-[-0.75px] text-text-primary md:text-[56px] md:leading-[62px] md:tracking-[-1.5px]">
              Software built for your industry.
            </h1>
            <p className="max-w-prose text-pretty text-lg leading-7 text-text-secondary">
              Every business works differently. Choose your industry to see the
              problems we solve and what we can build for you.
            </p>
            <ul className="flex flex-col gap-4">
              {heroPoints.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <MaterialIcon
                    name="check_circle"
                    className="h-6 w-6 shrink-0 text-brand-primary"
                  />
                  <span className="text-base leading-6 text-text-primary">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-4">
              <Button href="#all-industries">Choose Your Industry</Button>
              <Button href="/contact" variant="secondary">
                Book a Consultation
              </Button>
            </div>
          </div>

          <div className="animate-rise grid grid-cols-2 gap-4 [animation-delay:150ms] lg:col-span-6">
            {heroIndustries.map((industry) => (
              <Image
                key={industry.slug}
                src={industry.image.src}
                alt={industry.image.alt}
                width={1200}
                height={825}
                preload
                sizes="(min-width: 1240px) 290px, (min-width: 1024px) 24vw, 50vw"
                className="aspect-[4/3] w-full rounded-xl border border-border object-cover shadow-xs"
              />
            ))}
          </div>
        </Container>
      </section>
      <section
        id="all-industries"
        className="border-b border-border py-12 md:py-20"
      >
        <Container>
          <Stagger className="grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry) => (
              <StaggerItem key={industry.slug}>
                <IndustryCard industry={industry} headingLevel="h2" />
              </StaggerItem>
            ))}
            <StaggerItem className="flex flex-col items-start justify-center gap-4 rounded-xl border border-border bg-bg-secondary p-6 sm:col-span-2 lg:col-span-1 lg:p-8">
              <h2 className="text-2xl font-semibold leading-[30px] tracking-[-0.25px] text-text-primary">
                Don&apos;t see your industry?
              </h2>
              <p className="text-pretty text-[15px] leading-6 text-text-secondary">
                We also build for businesses outside this list. Tell us how
                yours works and we will suggest a way forward.
              </p>
              <Button href="/contact">Talk to Us</Button>
            </StaggerItem>
          </Stagger>
        </Container>
      </section>
      <FinalCTA />
    </>
  );
}
