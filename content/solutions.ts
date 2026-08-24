export type Solution = {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  highlights: string[];
  icon: string;
};

export const solutions: Solution[] = [
  {
    slug: "startups",
    title: "Startups",
    shortDescription:
      "Move from idea to MVP without sacrificing the foundations needed for growth.",
    description:
      "We help startups validate ideas, build MVPs, and establish engineering foundations that support rapid iteration and future scale — without cutting corners that create technical debt.",
    highlights: [
      "MVP development",
      "Product strategy",
      "Rapid iteration",
      "Scalable foundations",
      "Technical co-founder support",
    ],
    icon: "Rocket",
  },
  {
    slug: "growing-businesses",
    title: "Growing Businesses",
    shortDescription:
      "Modernize systems, launch new products, and scale engineering capabilities.",
    description:
      "As your business grows, your technology needs evolve. We help growing companies modernize legacy systems, launch new products, and extend their engineering capacity.",
    highlights: [
      "System modernization",
      "New product development",
      "Team augmentation",
      "Process optimization",
      "Technical debt reduction",
    ],
    icon: "TrendingUp",
  },
  {
    slug: "enterprises",
    title: "Enterprises",
    shortDescription:
      "Build secure, reliable software that integrates with complex business ecosystems.",
    description:
      "We partner with enterprise organizations to build secure, compliant, and reliable software that integrates seamlessly with existing systems and workflows.",
    highlights: [
      "Enterprise integrations",
      "Security & compliance",
      "Scalable architecture",
      "Cross-team collaboration",
      "Long-term support",
    ],
    icon: "Building2",
  },
  {
    slug: "digital-transformation",
    title: "Digital Transformation",
    shortDescription:
      "Replace outdated workflows with modern digital experiences.",
    description:
      "We help organizations transform manual processes and legacy systems into modern digital experiences that improve efficiency, reduce errors, and enable growth.",
    highlights: [
      "Workflow automation",
      "Legacy modernization",
      "Digital experiences",
      "Change management support",
      "Phased migration",
    ],
    icon: "RefreshCw",
  },
];

export function getSolutionBySlug(slug: string): Solution | undefined {
  return solutions.find((s) => s.slug === slug);
}

export function getAllSolutionSlugs(): string[] {
  return solutions.map((s) => s.slug);
}
