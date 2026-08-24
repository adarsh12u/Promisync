import Link from "next/link";
import { createMetadata } from "@/lib/seo/metadata";
import { caseStudies } from "@/content/case-studies";
import { PageHeader } from "@/components/shared/page-header";
import { Container, Section } from "@/components/ui/section";
import { Card, Badge } from "@/components/ui/card";
import { FinalCTA } from "@/components/home/final-cta";

export const metadata = createMetadata({
  title: "Work — Promisync",
  description:
    "Explore our portfolio of digital products, web applications, and software engineering projects.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <PageHeader
        title="Work that speaks for itself."
        description="A selection of projects showcasing our approach to product engineering and software development."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Work" }]}
      />
      <Section>
        <Container>
          <div className="mb-8 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4 text-sm text-amber-400">
            Sample projects shown below are placeholders. Replace with real case studies before launch.
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {caseStudies.map((project) => (
              <Link key={project.slug} href={`/work/${project.slug}`}>
                <Card className="flex h-full flex-col">
                  <div className="mb-4 flex aspect-[16/10] items-center justify-center rounded-xl bg-gradient-to-br from-brand-primary/10 to-brand-secondary/10">
                    <span className="text-4xl font-bold text-brand-primary/20">
                      {project.title.charAt(0)}
                    </span>
                  </div>
                  {project.isPlaceholder && (
                    <Badge className="mb-3 w-fit border-amber-500/20 bg-amber-500/10 text-amber-400">
                      Sample Project
                    </Badge>
                  )}
                  <Badge className="mb-3 w-fit">{project.industry}</Badge>
                  <h2 className="text-lg font-semibold text-text-primary">
                    {project.title}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-text-secondary">
                    {project.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} className="text-[10px]">
                        {tech}
                      </Badge>
                    ))}
                  </div>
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
