import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { caseStudies } from "@/content/case-studies";
import { Container, Section, SectionHeader } from "@/components/ui/section";
import { Badge } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

export function WorkSection() {
  const [featured, ...rest] = caseStudies;

  return (
    <Section tone="muted">
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="Selected work"
            title="Ideas we've helped bring to life."
            description="Sample project frameworks showing how we structure product work. Replace with real case studies before launch."
          />
        </Reveal>

        <div className="grid gap-5 lg:grid-cols-12">
          {featured && (
            <Reveal className="lg:col-span-7">
              <ProjectCard project={featured} featured />
            </Reveal>
          )}
          <div className="flex flex-col gap-5 lg:col-span-5">
            {rest.map((project, i) => (
              <Reveal key={project.slug} delay={0.08 * (i + 1)}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-10 text-center">
          <Button href="/work" variant="secondary">
            View all work
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </Container>
    </Section>
  );
}

function ProjectCard({
  project,
  featured = false,
}: {
  project: (typeof caseStudies)[number];
  featured?: boolean;
}) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className={cn(
        "card-glow group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-bg-card shadow-[var(--shadow-card)]",
        featured ? "p-0" : "p-0"
      )}
    >
      <div
        className={cn(
          "relative flex items-center justify-center bg-gradient-to-br from-brand-primary/15 via-bg-muted to-brand-secondary/15",
          featured ? "aspect-[16/10]" : "aspect-[16/9]"
        )}
      >
        <div className="absolute inset-6 rounded-xl border border-border/60 bg-bg-card/80 shadow-lg backdrop-blur-sm">
          <div className="flex h-8 items-center gap-1.5 border-b border-border px-3">
            <span className="h-2 w-2 rounded-full bg-red-400/70" />
            <span className="h-2 w-2 rounded-full bg-amber-400/70" />
            <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
          </div>
          <div className="grid grid-cols-3 gap-2 p-3">
            <div className="col-span-2 h-16 rounded-lg bg-brand-primary/10" />
            <div className="h-16 rounded-lg bg-brand-secondary/10" />
            <div className="h-10 rounded-lg bg-surface-muted" />
            <div className="h-10 rounded-lg bg-surface-muted" />
            <div className="h-10 rounded-lg bg-surface-muted" />
          </div>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6">
        {project.isPlaceholder && (
          <Badge className="mb-3 w-fit border-amber-500/20 bg-amber-500/10 text-amber-600 dark:text-amber-400">
            Sample project
          </Badge>
        )}
        <Badge className="mb-3 w-fit">{project.industry}</Badge>
        <h3
          className={cn(
            "font-bold text-text-primary",
            featured ? "text-2xl" : "text-lg"
          )}
        >
          {project.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-text-secondary">
          {project.description}
        </p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, featured ? 5 : 3).map((tech) => (
            <Badge key={tech} className="text-[10px]">
              {tech}
            </Badge>
          ))}
        </div>
        <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-primary">
          View project
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
