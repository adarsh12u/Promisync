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
import { Container, Section } from "@/components/ui/section";
import { Badge } from "@/components/ui/card";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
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
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
      />
      <Section>
        <Container>
          <div className="mx-auto max-w-3xl">
            <div className="mb-8 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-primary/10 text-brand-primary">
              <DynamicIcon name={service.icon} className="h-7 w-7" />
            </div>
            <p className="text-lg leading-relaxed text-text-secondary">
              {service.description}
            </p>
            <h2 className="mt-10 text-xl font-semibold text-text-primary">
              What we deliver
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {service.features.map((feature) => (
                <Badge key={feature}>{feature}</Badge>
              ))}
            </div>
          </div>
        </Container>
      </Section>
      <FinalCTA />
    </>
  );
}
