export type Insight = {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  publishedAt: string;
  readTime: string;
};

export const insights: Insight[] = [
  {
    slug: "building-products-that-scale",
    title: "Building Products That Scale From Day One",
    excerpt:
      "How to make early technical decisions that support growth without over-engineering your MVP.",
    content: `Building a product that scales doesn't mean building everything at once. It means making intentional decisions early that don't create barriers to growth later.

## Start with clear boundaries

Define what your MVP needs to do — and equally important, what it doesn't need to do yet. This clarity prevents scope creep and keeps your architecture focused.

## Choose proven foundations

Use established technologies and patterns for core infrastructure. Save experimentation for features where innovation creates real user value.

## Design for change

Build modular systems where components can be replaced or extended without rewriting everything. This doesn't require microservices on day one — it requires thoughtful separation of concerns.

## Measure what matters

Instrument your product from the start. Understanding how users interact with your product informs both product and technical decisions.

## Plan for the next phase

Document technical decisions and their rationale. When you're ready to scale, you'll know exactly where to invest.`,
    category: "Product Engineering",
    publishedAt: "2026-01-15",
    readTime: "5 min read",
  },
  {
    slug: "choosing-right-tech-stack",
    title: "Choosing the Right Tech Stack for Your Product",
    excerpt:
      "Technology decisions should be driven by product requirements, team capabilities, and long-term maintainability.",
    content: `The best tech stack isn't the newest or most popular — it's the one that best serves your product, team, and business goals.

## Product requirements first

Start with what your product needs to do. Real-time features, offline support, complex data relationships, and integration requirements all influence technology choices.

## Team expertise matters

A slightly less trendy stack that your team knows deeply will outperform a cutting-edge stack your team is learning on the job.

## Consider the ecosystem

Framework maturity, library availability, hiring pool, and community support all affect long-term maintainability.

## Don't over-optimize for scale

Most products don't fail because they can't handle millions of users. They fail because they never find product-market fit. Build for your current needs with clear paths to scale.

## Revisit decisions periodically

Technology landscapes evolve. Schedule regular architecture reviews to assess whether your stack still serves your product well.`,
    category: "Engineering",
    publishedAt: "2026-02-01",
    readTime: "6 min read",
  },
  {
    slug: "ai-integration-best-practices",
    title: "Integrating AI Into Your Product Responsibly",
    excerpt:
      "Practical guidance for adding AI capabilities that create real value for users.",
    content: `AI can transform products — but only when integrated thoughtfully, with clear purpose and appropriate guardrails.

## Start with user problems

Don't add AI because it's trendy. Identify specific user problems where AI provides genuine value — faster workflows, better recommendations, or new capabilities that weren't possible before.

## Design for transparency

Users should understand when AI is involved and what it can and can't do. Clear communication builds trust and sets appropriate expectations.

## Build fallback paths

AI systems fail. Design your product so that when AI doesn't perform as expected, users can still accomplish their goals through alternative paths.

## Protect user data

Understand what data flows to AI providers, how it's used, and what privacy implications exist. Implement appropriate data handling and consent mechanisms.

## Measure impact

Track whether AI features actually improve user outcomes. If they don't, iterate or remove them.`,
    category: "AI Development",
    publishedAt: "2026-02-20",
    readTime: "5 min read",
  },
];

export function getInsightBySlug(slug: string): Insight | undefined {
  return insights.find((i) => i.slug === slug);
}

export function getAllInsightSlugs(): string[] {
  return insights.map((i) => i.slug);
}
