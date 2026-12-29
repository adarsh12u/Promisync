import Image from "next/image";
import { getRelatedIndustries, type Industry } from "@/content/industries";
import { IndustryCard } from "@/components/industries/industry-card";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { MaterialIcon } from "@/components/shared/material-icon";
import { Button } from "@/components/ui/button";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/reveal";
import { Container } from "@/components/ui/section";

const steps = [
  {
    title: "Understand",
    description:
      "We learn how your business works today and agree what the software needs to improve.",
  },
  {
    title: "Plan",
    description:
      "You get a clear scope, screen designs, and a timeline before development starts.",
  },
  {
    title: "Build",
    description:
      "We work in short stages and show you progress regularly, so you can give feedback early.",
  },
  {
    title: "Launch & support",
    description:
      "We test, go live, train your team, and stay available for fixes and improvements.",
  },
];

function SectionIntro({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <Reveal className="flex max-w-prose flex-col gap-2">
      <h2 className="text-balance text-2xl font-semibold leading-[30px] tracking-[-0.25px] text-text-primary md:text-[34px] md:leading-10 md:tracking-[-0.5px]">
        {title}
      </h2>
      <p className="text-pretty text-[15px] leading-6 text-text-secondary">
        {description}
      </p>
    </Reveal>
  );
}

export function IndustryDetail({ industry }: { industry: Industry }) {
  return (
    <>
      {/* On laptops, fills the screen below the 65px header; capped on tall monitors. */}
      <section className="border-b border-border py-10 md:py-16 lg:min-h-[min(calc(100svh-65px),40rem)] lg:pt-[max(2rem,calc(12svh-28px))]">
        <Container className="grid items-center gap-8 lg:grid-cols-12 lg:items-start">
          <div className="flex flex-col items-start gap-5 lg:col-span-7">
            <p className="flex items-center gap-2.5 text-sm font-semibold text-brand-primary">
              <span className="flex h-9 w-9 items-center justify-center rounded-md bg-surface-variant">
                <DynamicIcon name={industry.icon} className="h-5 w-5" />
              </span>
              {industry.title}
            </p>
            <h1 className="text-balance text-[32px] font-bold leading-[38px] tracking-[-0.75px] text-text-primary md:text-[56px] md:leading-[62px] md:tracking-[-1.5px]">
              {industry.headline}
            </h1>
            <p className="max-w-prose text-pretty text-lg leading-7 text-text-secondary">
              {industry.description}
            </p>
            <div className="flex flex-wrap gap-4 pt-1">
              <Button href="/contact">Book a Consultation</Button>
              <Button href="#build" variant="secondary">
                See What We Build
              </Button>
            </div>
          </div>

          <figure className="overflow-hidden rounded-xl border border-border bg-bg-card shadow-xs lg:col-span-5">
            <Image
              src={industry.image.src}
              alt={industry.image.alt}
              width={1200}
              height={825}
              preload
              fetchPriority="high"
              sizes="(min-width: 1240px) 480px, (min-width: 1024px) 40vw, 100vw"
              className="aspect-[16/11] w-full object-cover lg:aspect-[5/4]"
            />
            <figcaption className="border-t border-border px-6 py-4 text-sm font-semibold text-brand-primary">
              {industry.tags.join(" · ")}
            </figcaption>
          </figure>
        </Container>
      </section>

      <section className="border-b border-border bg-bg-secondary py-12 md:py-20">
        <Container className="flex flex-col gap-8">
          <SectionIntro
            title="Problems we help you solve."
            description="Common challenges in your industry, and how the right software makes them easier."
          />
          <Stagger className="grid items-stretch gap-6 md:grid-cols-3">
            {industry.challenges.map((challenge, index) => (
              <StaggerItem
                key={challenge.title}
                className="flex flex-col gap-3 rounded-xl border border-border border-t-4 border-t-brand-primary bg-bg-card p-6 shadow-xs"
              >
                <span
                  aria-hidden="true"
                  className="font-mono text-sm font-bold text-brand-primary"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="text-xl font-semibold leading-7 tracking-[-0.15px] text-text-primary">
                  {challenge.title}
                </h3>
                <p className="text-pretty text-[15px] leading-6 text-text-secondary">
                  {challenge.description}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <section id="build" className="border-b border-border py-12 md:py-20">
        <Container className="flex flex-col gap-8">
          <SectionIntro
            title="What we can build for you."
            description="Start with one of these or combine several. Everything is shaped around how your business works."
          />
          <Stagger className="grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
            {industry.capabilities.map((capability) => (
              <StaggerItem
                key={capability.title}
                className="flex gap-4 rounded-xl border border-border bg-bg-card p-6 shadow-xs"
              >
                <MaterialIcon
                  name="check_circle"
                  className="mt-0.5 h-6 w-6 shrink-0 text-brand-primary"
                />
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-lg font-semibold leading-7 text-text-primary">
                    {capability.title}
                  </h3>
                  <p className="text-pretty text-[15px] leading-6 text-text-secondary">
                    {capability.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal className="flex flex-col gap-4 rounded-xl border border-border bg-bg-secondary p-6 lg:flex-row lg:items-center lg:justify-between">
            <h3 className="shrink-0 text-base font-semibold text-text-primary">
              Can connect with
            </h3>
            <ul className="flex flex-wrap gap-2">
              {industry.integrations.map((integration) => (
                <li
                  key={integration}
                  className="rounded-full border border-border bg-bg-card px-4 py-1.5 text-sm text-text-secondary"
                >
                  {integration}
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      <section className="border-b border-border bg-bg-secondary py-12 md:py-20">
        <Container className="flex flex-col gap-8">
          <SectionIntro
            title="How we work with you."
            description="A simple process, with no surprises and no technical background needed."
          />
          <Stagger className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <StaggerItem
                key={step.title}
                className="flex flex-col gap-3 border-t border-border pt-6"
              >
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-primary text-sm font-bold text-on-brand"
                >
                  {index + 1}
                </span>
                <h3 className="text-lg font-semibold leading-7 text-text-primary">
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

      <section className="border-b border-border py-12 md:py-20">
        <Container className="grid items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionIntro
              title="Common questions."
              description="Have a different question? Ask us on a call or through the contact page."
            />
          </div>
          <div className="flex flex-col gap-4 lg:col-span-8">
            {industry.faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-xl border border-border bg-bg-card shadow-xs"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl p-6 text-base font-semibold leading-6 text-text-primary hover:text-brand-primary [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <MaterialIcon
                    name="arrow_forward"
                    className="h-5 w-5 shrink-0 rotate-90 text-brand-primary transition-transform group-open:-rotate-90"
                  />
                </summary>
                <p className="max-w-prose px-6 pb-6 text-pretty text-[15px] leading-6 text-text-secondary">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-border bg-bg-secondary py-12 md:py-20">
        <Container className="flex flex-col gap-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionIntro
              title="Other industries we build for."
              description="See how we can help businesses in other fields."
            />
            <Button
              href="/industries"
              variant="secondary"
              className="shrink-0 self-start md:self-auto"
            >
              View All Industries
            </Button>
          </div>
          <Stagger className="grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {getRelatedIndustries(industry.slug).map((related) => (
              <StaggerItem key={related.slug}>
                <IndustryCard industry={related} />
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>
    </>
  );
}
