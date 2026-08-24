import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { createMetadata } from "@/lib/seo/metadata";
import { services } from "@/content/services";
import { PageHeader } from "@/components/shared/page-header";
import { Container, Section } from "@/components/ui/section";
import { Card } from "@/components/ui/card";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { FinalCTA } from "@/components/home/final-cta";

export const metadata = createMetadata({
  title: "Services — Promisync",
  description:
    "Product engineering, web development, mobile apps, UI/UX design, cloud & backend, and AI automation services for ambitious businesses.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="Services built for product success."
        description="From strategy to engineering to long-term optimization — everything you need to build and scale great software."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />
      <Section>
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Link key={service.slug} href={`/services/${service.slug}`} className="group">
                <Card className="h-full">
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-primary/10 text-brand-primary">
                    <DynamicIcon name={service.icon} className="h-5 w-5" />
                  </div>
                  <h2 className="text-lg font-semibold text-text-primary">
                    {service.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                    {service.shortDescription}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-brand-primary">
                    Learn more
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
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
