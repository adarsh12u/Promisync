import { notFound } from "next/navigation";
import { createMetadata } from "@/lib/seo/metadata";
import { serviceSchema, breadcrumbSchema } from "@/lib/seo/structured-data";
import { JsonLd } from "@/components/seo/json-ld";
import { siteConfig } from "@/lib/config/site";
import {
  getServiceBySlug,
  getAllServiceSlugs,
} from "@/content/services";
import { PageHeader } from "@/components/shared/page-header";
import { DetailContent } from "@/components/shared/detail-content";
import { FinalCTA } from "@/components/home/final-cta";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllServiceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return createMetadata({
    title: `${service.title} — Promisync`,
    description: service.description,
    path: `/services/${slug}`,
  });
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  return (
    <>
      <JsonLd
        data={[
          serviceSchema(service),
          breadcrumbSchema([
            { name: "Home", url: siteConfig.url },
            { name: "Services", url: `${siteConfig.url}/services` },
            { name: service.title, url: `${siteConfig.url}/services/${slug}` },
          ]),
        ]}
      />
      <PageHeader
        title={service.title}
        description={service.shortDescription}
      />
      <DetailContent
        icon={service.icon}
        description={service.description}
        listTitle="What we deliver"
        items={service.features}
      />
      <FinalCTA />
    </>
  );
}
