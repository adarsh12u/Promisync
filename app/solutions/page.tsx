import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { createMetadata } from "@/lib/seo/metadata";
import { solutions } from "@/content/solutions";
import { PageHeader } from "@/components/shared/page-header";
import { Container, Section } from "@/components/ui/section";
import { Card } from "@/components/ui/card";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { FinalCTA } from "@/components/home/final-cta";

export const metadata = createMetadata({
  title: "Solutions — Promisync",
  description:
    "Software solutions for startups, growing businesses, enterprises, and digital transformation initiatives.",
  path: "/solutions",
});

export default function SolutionsPage() {
  return (
    <>
      <PageHeader
        title="Software built around your business."
        description="Whether you're launching a startup, scaling a growing business, or transforming enterprise operations — we adapt to your needs."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Solutions" }]}
      />
      <Section>
        <Container>
          <div className="grid gap-6 sm:grid-cols-2">
            {solutions.map((solution) => (
              <Link key={solution.slug} href={`/solutions/${solution.slug}`} className="group">
                <Card className="h-full">
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-secondary/10 text-brand-secondary">
                    <DynamicIcon name={solution.icon} className="h-5 w-5" />
                  </div>
                  <h2 className="text-xl font-semibold text-text-primary">
                    {solution.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                    {solution.shortDescription}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-brand-primary">
                    Learn more
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Card>
              </Link>
            ))}
          </div>
        </Container>
      </Section>
      <FinalCTA />
    </>
  );
}
