import { notFound } from "next/navigation";
import { createArticleMetadata } from "@/lib/seo/metadata";
import { articleSchema, breadcrumbSchema } from "@/lib/seo/structured-data";
import { JsonLd } from "@/components/seo/json-ld";
import { siteConfig } from "@/lib/config/site";
import {
  getInsightBySlug,
  getAllInsightSlugs,
} from "@/content/insights";
import { PageHeader, Prose } from "@/components/shared/page-header";
import { Container, Section } from "@/components/ui/section";
import { Badge } from "@/components/ui/card";
import { FinalCTA } from "@/components/home/final-cta";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllInsightSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) return {};

  return createArticleMetadata({
    title: `${article.title} — Promisync Insights`,
    description: article.excerpt,
    path: `/insights/${slug}`,
    publishedTime: article.publishedAt,
  });
}

function renderMarkdown(content: string) {
  const sections = content.split("\n\n");
  return sections.map((section, i) => {
    if (section.startsWith("## ")) {
      return (
        <h2 key={i} className="mt-8 text-xl font-semibold text-text-primary">
          {section.replace("## ", "")}
        </h2>
      );
    }
    return (
      <p key={i} className="mt-4 leading-relaxed text-text-secondary">
        {section}
      </p>
    );
  });
}

export default async function InsightDetailPage({ params }: Props) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) notFound();

  return (
    <>
      <JsonLd
        data={[
          articleSchema(article),
          breadcrumbSchema([
            { name: "Home", url: siteConfig.url },
            { name: "Insights", url: `${siteConfig.url}/insights` },
            { name: article.title, url: `${siteConfig.url}/insights/${slug}` },
          ]),
        ]}
      />
      <PageHeader
        title={article.title}
        description={article.excerpt}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Insights", href: "/insights" },
          { label: article.title },
        ]}
      />
      <Section>
        <Container>
          <article className="mx-auto max-w-3xl">
            <div className="mb-8 flex items-center gap-3">
              <Badge>{article.category}</Badge>
              <time
                dateTime={article.publishedAt}
                className="text-sm text-text-muted"
              >
                {new Date(article.publishedAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
              <span className="text-sm text-text-muted">{article.readTime}</span>
            </div>
            <Prose>{renderMarkdown(article.content)}</Prose>
          </article>
        </Container>
      </Section>
      <FinalCTA />
    </>
  );
}
