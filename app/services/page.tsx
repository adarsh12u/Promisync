import Image from "next/image";
import { createMetadata } from "@/lib/seo/metadata";
import { SeoSection } from "@/components/home/seo-section";
import { DomainDirectory } from "@/components/services/domain-directory";
import { ServiceDirectory } from "@/components/services/service-directory";
import { StatusPill } from "@/components/shared/status-pill";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Container } from "@/components/ui/section";

export const metadata = createMetadata({
  title: "Services & Domain Expertise — Promisync",
  description:
    "Website, web app, mobile, desktop, and custom software development plus SEO services, with domain expertise in e-commerce, healthcare, LMS, AI browser extensions, RAG systems, and SaaS.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      {/* On laptops, fills the screen below the 65px header; capped on tall monitors. */}
      <section className="border-b border-border py-6 md:py-12 lg:min-h-[min(calc(100svh-65px),40rem)] lg:pt-[max(2rem,calc(12svh-28px))]">
        <Container className="grid items-center gap-8 lg:grid-cols-12 lg:items-start">
          <div className="animate-rise flex flex-col items-start gap-4 lg:col-span-7">
            <StatusPill>6 Core Domains · 7 Services</StatusPill>
            <h1 className="text-balance text-[28px] font-bold leading-[34px] tracking-[-0.5px] text-text-primary md:text-[56px] md:leading-[62px] md:tracking-[-1.5px]">
              Services &amp; domain expertise built for production scale.
            </h1>
            <p className="max-w-prose text-pretty text-lg leading-7 text-text-secondary">
              We pair full-cycle IT engineering and 24/7 cloud operations with
              deep domain experience across e-commerce, healthcare, learning
              platforms, AI browser extensions, RAG systems, and SaaS mobile
              apps.
            </p>
          </div>

          <figure className="animate-rise group overflow-hidden rounded-xl border border-border bg-bg-card shadow-xs [animation-delay:150ms] lg:col-span-5">
            <div className="overflow-hidden">
              <Image
                src="/images/services-team.jpg"
                alt="Colleagues working together on laptops in a modern glass-walled office"
                width={1400}
                height={960}
                preload
                fetchPriority="high"
                sizes="(min-width: 1240px) 480px, (min-width: 1024px) 40vw, 100vw"
                className="aspect-[16/11] w-full lg:aspect-[5/4] object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105"
              />
            </div>
            <figcaption className="flex items-center justify-between gap-4 border-t border-border px-6 py-4">
              <span className="text-sm font-medium leading-5 text-text-secondary">
                Sprint kickoff
              </span>
              <span className="text-base font-semibold leading-6 tabular-nums text-brand-primary">
                2–4 weeks
              </span>
            </figcaption>
          </figure>
        </Container>
      </section>

      <DomainDirectory />

      <ServiceDirectory />

      <SeoSection />

      <section className="bg-bg-secondary py-8 md:py-12">
        <Container>
          <Reveal className="flex flex-col justify-between gap-6 rounded-3xl border border-border bg-bg-card p-8 shadow-xs md:flex-row md:items-center">
            <div className="flex max-w-prose flex-col gap-2">
              <h2 className="text-2xl font-semibold leading-[30px] tracking-[-0.25px] text-text-primary">
                Ready to scope your domain build or IT migration?
              </h2>
              <p className="text-[15px] leading-6 text-text-secondary">
                Book a 30-minute technical session with a Promisync principal
                architect.
              </p>
            </div>
            <Button href="/contact" className="shrink-0">
              Book a Consultation
            </Button>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
