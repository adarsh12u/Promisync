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
import { DetailContent } from "@/components/shared/detail-content";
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
      />
      <DetailContent
        icon={solution.icon}
        description={solution.description}
        listTitle="How we help"
        items={solution.highlights}
      />
      <FinalCTA />
    </>
  );
}
