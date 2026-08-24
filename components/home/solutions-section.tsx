import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { solutions } from "@/content/solutions";
import { Container, Section, SectionHeader } from "@/components/ui/section";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/reveal";

const accents = [
  "from-brand-primary/20 to-brand-primary/5",
  "from-brand-secondary/20 to-brand-secondary/5",
  "from-accent-cyan/20 to-accent-cyan/5",
  "from-brand-primary/15 via-brand-secondary/10 to-transparent",
];

export function SolutionsSection() {
  return (
    <Section tone="muted">
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="Solutions"
            title="Built around your business."
            description="Whether you're launching, scaling, or transforming — we adapt to how you work."
          />
        </Reveal>
        <Stagger className="grid gap-5 sm:grid-cols-2">
          {solutions.map((solution, i) => (
            <StaggerItem key={solution.slug}>
              <Link
                href={`/solutions/${solution.slug}`}
                className="card-glow group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-bg-card p-7 shadow-[var(--shadow-card)] md:p-8"
              >
                <div
                  className={`pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full bg-gradient-to-br ${accents[i % accents.length]} blur-2xl transition-opacity group-hover:opacity-100`}
                  aria-hidden="true"
                />
                <div className="relative mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-surface-muted text-brand-primary">
                  <DynamicIcon name={solution.icon} className="h-6 w-6" />
                </div>
                <h3 className="relative text-2xl font-bold text-text-primary">
                  {solution.title}
                </h3>
                <p className="relative mt-3 flex-1 text-sm leading-relaxed text-text-secondary md:text-base">
                  {solution.shortDescription}
                </p>
                <span className="relative mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-primary">
                  Explore
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}
