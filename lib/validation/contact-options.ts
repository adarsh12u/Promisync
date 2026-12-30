// Kept apart from the zod schema so the browser does not download zod.
export const focusAreas = [
  "Managed Cloud & SRE",
  "E-Commerce & Retail",
  "Healthcare / LMS",
  "RAG & AI Extensions",
  "SaaS & Mobile Apps",
  "SEO & Google Ranking",
  "Kissa Photobooks",
] as const;

/** Topics from people buying a product, who have no engineering team to describe. */
export const productTopics: readonly string[] = ["Kissa Photobooks"];

export const teamSizes = [
  "1–15 engineers",
  "16–50 engineers",
  "51–200 engineers",
  "200+ engineers",
] as const;
