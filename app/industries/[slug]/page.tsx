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
import { DetailContent } from "@/components/shared/detail-content";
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
      />
      <DetailContent
        icon={industry.icon}
        description={industry.description}
        listTitle="What we can build"
        items={industry.capabilities}
      />
      <FinalCTA />
    </>
  );
}
