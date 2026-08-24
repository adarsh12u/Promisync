import { notFound } from "next/navigation";
import { createMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema } from "@/lib/seo/structured-data";
import { JsonLd } from "@/components/seo/json-ld";
import { siteConfig } from "@/lib/config/site";
import {
  getCaseStudyBySlug,
  getAllCaseStudySlugs,
} from "@/content/case-studies";
import { PageHeader } from "@/components/shared/page-header";
import { Container, Section } from "@/components/ui/section";
import { Badge } from "@/components/ui/card";
import { FinalCTA } from "@/components/home/final-cta";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllCaseStudySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = getCaseStudyBySlug(slug);
  if (!project) return {};

  return createMetadata({
    title: `${project.title} — Promisync Work`,
    description: project.description,
    path: `/work/${slug}`,
  });
}

export default async function WorkDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getCaseStudyBySlug(slug);
  if (!project) notFound();

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.url },
          { name: "Work", url: `${siteConfig.url}/work` },
          { name: project.title, url: `${siteConfig.url}/work/${slug}` },
        ])}
      />
      <PageHeader
        title={project.title}
        description={project.description}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Work", href: "/work" },
          { label: project.title },
        ]}
      />
      <Section>
        <Container>
          <div className="mx-auto max-w-3xl">
            {project.isPlaceholder && (
              <div className="mb-8 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4 text-sm text-amber-400">
                {project.placeholderNote}
              </div>
            )}
            <div className="mb-8 flex aspect-[16/9] items-center justify-center rounded-2xl bg-gradient-to-br from-brand-primary/10 to-brand-secondary/10">
              <span className="text-6xl font-bold text-brand-primary/20">
                {project.title.charAt(0)}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge>{project.industry}</Badge>
              {project.technologies.map((tech) => (
                <Badge key={tech}>{tech}</Badge>
              ))}
            </div>
            <h2 className="mt-10 text-xl font-semibold text-text-primary">
              Outcome
            </h2>
            <p className="mt-3 text-lg leading-relaxed text-text-secondary">
              {project.outcome}
            </p>
          </div>
        </Container>
      </Section>
      <FinalCTA />
    </>
  );
}
