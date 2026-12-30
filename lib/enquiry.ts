import type { focusAreas } from "@/lib/validation/contact-options";

type Topic = (typeof focusAreas)[number];

/** Contact form topic for each product, by product slug. */
const topicByProduct: Record<string, Topic> = { kissa: "Kissa Photobooks" };

/** Choices made in the designer, in the order they appear in the request. */
const designFields = [
  ["occasion", "Occasion"],
  ["design", "Design"],
  ["format", "Format"],
  ["colour", "Cover colour"],
  ["title", "Cover title"],
  ["subtitle", "Second line"],
] as const;

export type DesignChoice = Partial<
  Record<(typeof designFields)[number][0], string>
>;

/** Link to the booking form with the product and any design choices filled in. */
export function enquiryHref(product: string, choice: DesignChoice = {}) {
  const params = new URLSearchParams({ product });
  for (const [key] of designFields) {
    const value = choice[key]?.trim();
    if (value) params.set(key, value);
  }
  return `/contact?${params}`;
}

/** Reads a link made by enquiryHref back into starting values for the form. */
export function readEnquiry(params: { get(name: string): string | null }) {
  const product = params.get("product") ?? "";
  if (!Object.hasOwn(topicByProduct, product)) return undefined;

  const lines = designFields.flatMap(([key, label]) => {
    const value = params.get(key)?.trim().slice(0, 60);
    return value ? [`${label}: ${value}`] : [];
  });
  return { topic: topicByProduct[product], brief: lines.join("\n") };
}
