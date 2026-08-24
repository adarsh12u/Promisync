import { notFound } from "next/navigation";
import { createMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema } from "@/lib/seo/structured-data";
import { JsonLd } from "@/components/seo/json-ld";
import { siteConfig } from "@/lib/config/site";
import {
  getIndustryBySlug,
  getAllIndustrySlugs,
} from "@/content/industries";
import { PageHeader } from "@/components/shared/page-header";
import { Container, Section } from "@/components/ui/section";
import { Badge } from "@/components/ui/card";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { FinalCTA } from "@/components/home/final-cta";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllIndustrySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) return {};

  return createMetadata({
    title: `${industry.title} Software Development — Promisync`,
    description: industry.description,
    path: `/industries/${slug}`,
  });
}

export default async function IndustryDetailPage({ params }: Props) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) notFound();

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.url },
          { name: "Industries", url: `${siteConfig.url}/industries` },
          { name: industry.title, url: `${siteConfig.url}/industries/${slug}` },
        ])}
      />
      <PageHeader
        title={industry.title}
        description={industry.shortDescription}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Industries", href: "/industries" },
          { label: industry.title },
        ]}
      />
      <Section>
        <Container>
          <div className="mx-auto max-w-3xl">
            <div className="mb-8 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-surface-muted text-brand-primary">
              <DynamicIcon name={industry.icon} className="h-7 w-7" />
            </div>
            <p className="text-lg leading-relaxed text-text-secondary">
              {industry.description}
            </p>
            <h2 className="mt-10 text-xl font-semibold text-text-primary">
              What we can build
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {industry.capabilities.map((cap) => (
                <Badge key={cap}>{cap}</Badge>
              ))}
            </div>
          </div>
        </Container>
      </Section>
      <FinalCTA />
    </>
  );
}
