import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config/site";
import { getAllServiceSlugs } from "@/content/services";
import { getAllSolutionSlugs } from "@/content/solutions";
import { getAllIndustrySlugs } from "@/content/industries";
import { publishedCaseStudies } from "@/content/case-studies";
import { getAllInsightSlugs } from "@/content/insights";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;

  const staticPages = [
    "",
    "/services",
    "/solutions",
    "/industries",
    ...(publishedCaseStudies.length ? ["/work"] : []),
    "/about",
    "/insights",
    "/contact",
    "/privacy",
    "/terms",
  ];

  const servicePages = getAllServiceSlugs().map(
    (slug) => `/services/${slug}`
  );
  const solutionPages = getAllSolutionSlugs().map(
    (slug) => `/solutions/${slug}`
  );
  const industryPages = getAllIndustrySlugs().map(
    (slug) => `/industries/${slug}`
  );
  const workPages = publishedCaseStudies.map(({ slug }) => `/work/${slug}`);
  const insightPages = getAllInsightSlugs().map(
    (slug) => `/insights/${slug}`
  );

  const allPages = [
    ...staticPages,
    ...servicePages,
    ...solutionPages,
    ...industryPages,
    ...workPages,
    ...insightPages,
  ];

  return allPages.map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path.split("/").length === 1 ? 0.8 : 0.6,
  }));
}
