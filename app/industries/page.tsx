import Link from "next/link";
import { createMetadata } from "@/lib/seo/metadata";
import { industries } from "@/content/industries";
import { PageHeader } from "@/components/shared/page-header";
import { Container, Section } from "@/components/ui/section";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { FinalCTA } from "@/components/home/final-cta";

export const metadata = createMetadata({
  title: "Industries — Promisync",
  description:
    "Areas we can build for — healthcare, fintech, e-commerce, SaaS, logistics, education, and more.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHeader
        title="Technology that adapts to your world."
        description="Areas we can build for — tailored solutions across diverse industries and business contexts."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Industries" }]}
      />
      <Section>
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry) => (
              <Link
                key={industry.slug}
                href={`/industries/${industry.slug}`}
                className="group rounded-2xl border border-border bg-bg-card p-6 transition-all duration-300 hover:border-brand-primary/20"
              >
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-surface-muted text-text-secondary transition-colors group-hover:text-brand-primary">
                  <DynamicIcon name={industry.icon} className="h-5 w-5" />
                </div>
                <h2 className="text-lg font-semibold text-text-primary">
                  {industry.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {industry.shortDescription}
                </p>
              </Link>
            ))}
          </div>
        </Container>
      </Section>
      <FinalCTA />
    </>
  );
}
