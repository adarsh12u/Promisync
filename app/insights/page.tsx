import Link from "next/link";
import { createMetadata } from "@/lib/seo/metadata";
import { insights } from "@/content/insights";
import { PageHeader } from "@/components/shared/page-header";
import { Container, Section } from "@/components/ui/section";
import { Badge } from "@/components/ui/card";
import { FinalCTA } from "@/components/home/final-cta";

export const metadata = createMetadata({
  title: "Insights — Promisync",
  description:
    "Articles and insights on software product development, engineering best practices, AI integration, and digital transformation.",
  path: "/insights",
});

export default function InsightsPage() {
  return (
    <>
      <PageHeader
        title="Insights on building great software."
        description="Perspectives on product engineering, modern development practices, and building technology that lasts."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Insights" }]}
      />
      <Section>
        <Container>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {insights.map((article) => (
              <Link
                key={article.slug}
                href={`/insights/${article.slug}`}
                className="group rounded-2xl border border-border bg-bg-card p-6 transition-all duration-300 hover:border-brand-primary/20"
              >
                <Badge className="mb-4">{article.category}</Badge>
                <h2 className="text-lg font-semibold text-text-primary group-hover:text-brand-primary transition-colors">
                  {article.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {article.excerpt}
                </p>
                <div className="mt-4 flex items-center gap-3 text-xs text-text-muted">
                  <time dateTime={article.publishedAt}>
                    {new Date(article.publishedAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </time>
                  <span>·</span>
                  <span>{article.readTime}</span>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </Section>
      <FinalCTA />
    </>
  );
}
