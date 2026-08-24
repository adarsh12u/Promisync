import { notFound } from "next/navigation";
import { createMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema } from "@/lib/seo/structured-data";
import { JsonLd } from "@/components/seo/json-ld";
import { siteConfig } from "@/lib/config/site";
import {
  getSolutionBySlug,
  getAllSolutionSlugs,
} from "@/content/solutions";
import { PageHeader } from "@/components/shared/page-header";
import { Container, Section } from "@/components/ui/section";
import { Badge } from "@/components/ui/card";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { FinalCTA } from "@/components/home/final-cta";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllSolutionSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const solution = getSolutionBySlug(slug);
  if (!solution) return {};

  return createMetadata({
    title: `${solution.title} — Promisync Solutions`,
    description: solution.description,
    path: `/solutions/${slug}`,
  });
}

export default async function SolutionDetailPage({ params }: Props) {
  const { slug } = await params;
  const solution = getSolutionBySlug(slug);
  if (!solution) notFound();

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.url },
          { name: "Solutions", url: `${siteConfig.url}/solutions` },
          { name: solution.title, url: `${siteConfig.url}/solutions/${slug}` },
        ])}
      />
      <PageHeader
        title={solution.title}
        description={solution.shortDescription}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Solutions", href: "/solutions" },
          { label: solution.title },
        ]}
      />
      <Section>
        <Container>
          <div className="mx-auto max-w-3xl">
            <div className="mb-8 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-secondary/10 text-brand-secondary">
              <DynamicIcon name={solution.icon} className="h-7 w-7" />
            </div>
            <p className="text-lg leading-relaxed text-text-secondary">
              {solution.description}
            </p>
            <h2 className="mt-10 text-xl font-semibold text-text-primary">
              How we help
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {solution.highlights.map((highlight) => (
                <Badge key={highlight}>{highlight}</Badge>
              ))}
            </div>
          </div>
        </Container>
      </Section>
      <FinalCTA />
    </>
  );
}
