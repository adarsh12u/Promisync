import { differentiators, engagementModels, values } from "@/content/home";
import { Container, Section, SectionHeader } from "@/components/ui/section";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { Button } from "@/components/ui/button";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/reveal";

export function WhyPromisyncSection() {
  return (
    <Section tone="dark" grid>
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="Why Promisync"
            title="More than a development team."
            description="We combine product thinking, engineering quality, and transparent partnership."
            align="center"
          />
        </Reveal>
        <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {differentiators.map((item) => (
            <StaggerItem key={item.title}>
              <div className="card-glow h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm">
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-primary/15 text-brand-primary">
                  <DynamicIcon name={item.icon} className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A8B0BE]">
                  {item.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}

export function EngagementModelsSection() {
  return (
    <Section tone="light">
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="Engagement models"
            title="A model that fits your project."
            description="Start a product, extend your team, or build a dedicated long-term partnership."
          />
        </Reveal>
        <Stagger className="grid gap-5 md:grid-cols-3">
          {engagementModels.map((model, i) => (
            <StaggerItem key={model.title}>
              <div className="card-glow flex h-full flex-col rounded-3xl border border-border bg-bg-card p-7 shadow-[var(--shadow-card)]">
                <span className="text-4xl font-bold text-brand-primary/25">
                  0{i + 1}
                </span>
                <div className="mt-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-secondary/10 text-brand-secondary">
                  <DynamicIcon name={model.icon} className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-xl font-bold text-text-primary">
                  {model.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-text-secondary">
                  {model.description}
                </p>
                <p className="mt-4 text-xs font-medium uppercase tracking-wider text-text-muted">
                  Best for teams ready to move
                </p>
                <Button href={model.href} variant="secondary" className="mt-5 w-full">
                  {model.cta}
                </Button>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}

export function TrustPrinciplesSection() {
  const principles = [
    { label: "Product-first", detail: "Outcomes over output" },
    { label: "Engineering-led", detail: "Quality at every layer" },
    { label: "Long-term", detail: "Partners, not vendors" },
    { label: "Transparent", detail: "Clear communication always" },
  ];

  return (
    <Section tone="muted" className="py-14 md:py-16">
      <Container>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-border bg-bg-card px-5 py-6 text-center shadow-[var(--shadow-card)]"
            >
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-brand-primary">
                {item.label}
              </p>
              <p className="mt-2 text-sm text-text-secondary">{item.detail}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export function AboutSection() {
  return (
    <Section tone="light">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <SectionHeader
              eyebrow="About Promisync"
              title="We're building more than software."
              className="mb-0"
            />
            <div className="mt-6 space-y-4 text-text-secondary">
              <p className="leading-relaxed">
                Promisync was created with a simple belief: great software
                should make ambitious ideas possible.
              </p>
              <p className="leading-relaxed">
                We combine engineering, product thinking, design, and
                collaboration to help companies build technology they can rely
                on.
              </p>
              <p className="leading-relaxed">
                Our goal is not simply to deliver software. Our goal is to
                become the technology partner behind products that matter.
              </p>
            </div>
            <Button href="/about" variant="secondary" className="mt-8">
              About Promisync
            </Button>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border bg-bg-card shadow-[var(--shadow-card)]">
              <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/15 via-transparent to-brand-secondary/15" />
              <div className="absolute inset-0 bg-grid opacity-40" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="space-y-1 text-center">
                  <p className="text-5xl font-bold tracking-tight text-brand-primary/40 md:text-6xl">
                    Think.
                  </p>
                  <p className="text-5xl font-bold tracking-tight text-brand-secondary/40 md:text-6xl">
                    Build.
                  </p>
                  <p className="text-5xl font-bold tracking-tight text-accent-cyan/40 md:text-6xl">
                    Grow.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

export function ValuesSection() {
  return (
    <Section tone="muted">
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="Values"
            title="What we stand for."
            align="center"
          />
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {values.map((value) => (
            <div key={value.title} className="text-center">
              <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-bg-card text-brand-primary shadow-[var(--shadow-card)]">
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
  );
}
