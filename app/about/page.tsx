import { createMetadata } from "@/lib/seo/metadata";
import { values, differentiators, processSteps } from "@/content/home";
import { PageHeader } from "@/components/shared/page-header";
import { Container, Section, SectionHeader } from "@/components/ui/section";
import { Card } from "@/components/ui/card";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { FinalCTA } from "@/components/home/final-cta";

export const metadata = createMetadata({
  title: "About — Promisync",
  description:
    "Promisync is a software development and product engineering company helping businesses turn ambitious ideas into reliable digital products.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="We're building more than software."
        description="Promisync was created with a simple belief: great software should make ambitious ideas possible."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
      />
      <Section>
        <Container>
          <div className="mx-auto max-w-3xl space-y-6 text-lg leading-relaxed text-text-secondary">
            <p>
              We combine engineering, product thinking, design, and collaboration
              to help companies build technology they can rely on.
            </p>
            <p>
              Our goal is not simply to deliver software. Our goal is to become
              the technology partner behind products that matter.
            </p>
          </div>
        </Container>
      </Section>
      <Section className="bg-bg-secondary/30">
        <Container>
          <SectionHeader title="What we stand for." />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {values.map((value) => (
              <div key={value.title} className="text-center">
                <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-surface-muted text-brand-primary">
                  <DynamicIcon name={value.icon} className="h-5 w-5" />
                </div>
                <h3 className="text-sm font-semibold text-text-primary">
                  {value.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-text-muted">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>
      <Section>
        <Container>
          <SectionHeader title="Why teams choose Promisync." />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {differentiators.map((item) => (
              <Card key={item.title} hover={false}>
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-primary/10 text-brand-primary">
                  <DynamicIcon name={item.icon} className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold text-text-primary">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {item.description}
                </p>
              </Card>
            ))}
          </div>
        </Container>
      </Section>
      <Section className="bg-bg-secondary/30">
        <Container>
          <SectionHeader title="How we work." />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {processSteps.map((step) => (
              <div key={step.number} className="rounded-2xl border border-border bg-bg-card p-6">
                <span className="text-sm font-semibold text-brand-primary">
                  {step.number}
                </span>
                <h3 className="mt-2 text-lg font-semibold text-text-primary">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-text-secondary">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>
      <FinalCTA />
    </>
  );
}
