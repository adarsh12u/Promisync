import Link from "next/link";
import { createMetadata } from "@/lib/seo/metadata";
import { developmentServices } from "@/content/offerings";
import { SeoSection } from "@/components/home/seo-section";
import { DomainDirectory } from "@/components/services/domain-directory";
import { StatusPill } from "@/components/shared/status-pill";
import { Button } from "@/components/ui/button";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/reveal";
import { Container } from "@/components/ui/section";
import { cn } from "@/lib/utils";

export const metadata = createMetadata({
  title: "Services & Domain Expertise — Promisync",
  description:
    "Website, web app, mobile, desktop, and custom software development plus SEO services, with domain expertise in e-commerce, healthcare, LMS, AI browser extensions, RAG systems, and SaaS.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-border py-6 md:py-12">
        <Container className="grid items-end gap-8 lg:grid-cols-12">
          <div className="animate-rise flex flex-col items-start gap-4 lg:col-span-8">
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

          <dl className="animate-rise grid [animation-delay:150ms] grid-cols-2 gap-4 rounded-xl border border-border bg-bg-card p-6 lg:col-span-4">
            <Stat value="99.99%" label="Production SLA" />
            <Stat value="2–4 wks" label="Sprint kickoff" accent />
          </dl>
        </Container>
      </section>

      <DomainDirectory />

      <section id="services" className="border-b border-border py-8 md:py-12">
        <Container className="flex flex-col gap-6">
          <Reveal className="flex max-w-prose flex-col gap-2">
            <h2 className="text-balance text-2xl font-semibold leading-[30px] tracking-[-0.25px] text-text-primary md:text-[34px] md:leading-10 md:tracking-[-0.5px]">
              Software &amp; application development services.
            </h2>
            <p className="text-pretty text-[15px] leading-6 text-text-secondary">
              From responsive websites and full-stack web apps to native mobile,
              desktop, and custom enterprise software—built end to end by
              dedicated engineering squads.
            </p>
          </Reveal>

          <Stagger className="grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
            {developmentServices.map((service) => (
              <StaggerItem key={service.title}>
              <article className="flex h-full flex-col gap-3 rounded-xl border border-border bg-bg-card p-6 transition duration-300 hover:border-brand-primary hover:shadow-md motion-safe:hover:-translate-y-1">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-xl font-semibold leading-7 tracking-[-0.15px] text-text-primary">
                    {service.href ? (
                      <Link
                        href={service.href}
                        className="transition-colors hover:text-brand-primary"
                      >
                        {service.title}
                      </Link>
                    ) : (
                      service.title
                    )}
                  </h3>
                  <span
                    className={cn(
                      "font-mono text-[13px] font-bold leading-[18px] tracking-[0.25px] tabular-nums",
                      service.accent === "secondary"
                        ? "text-brand-secondary"
                        : "text-brand-primary"
                    )}
                  >
                    {service.tag}
                  </span>
                </div>
                <p className="text-pretty text-[15px] leading-6 text-text-secondary">
                  {service.description}
                </p>
              </article>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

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

function Stat({
  value,
  label,
  accent = false,
}: {
  value: string;
  label: string;
  accent?: boolean;
}) {
  return (
    <div className="flex flex-col-reverse justify-end gap-1">
      <dt className="text-[13px] leading-5 text-text-secondary">{label}</dt>
      <dd
        className={cn(
          "font-mono text-xl font-bold leading-[26px] tracking-[-0.25px] tabular-nums",
          accent ? "text-brand-secondary" : "text-brand-primary"
        )}
      >
        {value}
      </dd>
    </div>
  );
}
