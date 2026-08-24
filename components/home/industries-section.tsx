import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { industries } from "@/content/industries";
import { Container, Section, SectionHeader } from "@/components/ui/section";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/reveal";

export function IndustriesSection() {
  return (
    <Section tone="light">
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="Industries"
            title="Technology that adapts to your world."
            description="Areas we can build for — tailored software across diverse business contexts."
          />
        </Reveal>
        <Stagger className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((industry) => (
            <StaggerItem key={industry.slug}>
              <Link
                href={`/industries/${industry.slug}`}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-bg-card p-5 shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:border-brand-primary/30 hover:shadow-lg hover:shadow-brand-primary/10"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-surface-muted text-text-secondary transition-colors group-hover:bg-brand-primary/10 group-hover:text-brand-primary">
                  <DynamicIcon name={industry.icon} className="h-5 w-5" />
                </div>
                <h3 className="text-sm font-semibold text-text-primary">
                  {industry.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-text-muted opacity-0 transition-opacity duration-300 group-hover:opacity-100 max-sm:opacity-100">
                  {industry.shortDescription}
                </p>
                <ArrowRight className="mt-auto pt-3 h-4 w-4 text-brand-primary opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100 max-sm:opacity-60" />
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}
