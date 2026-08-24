import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { insights } from "@/content/insights";
import { Container, Section, SectionHeader } from "@/components/ui/section";
import { Badge } from "@/components/ui/card";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/reveal";

export function InsightsPreviewSection() {
  return (
    <Section tone="light">
      <Container>
        <Reveal>
          <div className="mb-12 flex flex-col items-start justify-between gap-4 md:mb-16 md:flex-row md:items-end">
            <SectionHeader
              eyebrow="Insights"
              title="Ideas, engineering, and product thinking."
              className="mb-0"
            />
            <Link
              href="/insights"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand-primary"
            >
              View all insights
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
        <Stagger className="grid gap-5 md:grid-cols-3">
          {insights.map((article) => (
            <StaggerItem key={article.slug}>
              <Link
                href={`/insights/${article.slug}`}
                className="card-glow group flex h-full flex-col rounded-2xl border border-border bg-bg-card p-6 shadow-[var(--shadow-card)]"
              >
                <Badge className="mb-4 w-fit">{article.category}</Badge>
                <h3 className="text-lg font-semibold text-text-primary transition-colors group-hover:text-brand-primary">
                  {article.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-text-secondary">
                  {article.excerpt}
                </p>
                <div className="mt-5 flex items-center justify-between text-xs text-text-muted">
                  <time dateTime={article.publishedAt}>
                    {new Date(article.publishedAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </time>
                  <span>{article.readTime}</span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}
