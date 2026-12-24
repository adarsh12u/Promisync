export type CaseStudy = {
  slug: string;
  title: string;
  industry: string;
  description: string;
  technologies: string[];
  outcome: string;
  isPlaceholder: boolean;
  placeholderNote?: string;
};

// PLACEHOLDER_PROJECT — Replace with real client/project information before launch.
export const caseStudies: CaseStudy[] = [
  {
    slug: "placeholder-saas-platform",
    title: "SaaS Platform",
    industry: "SaaS",
    description:
      "A scalable subscription platform with multi-tenant architecture, billing integration, and analytics dashboard.",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Stripe", "AWS"],
    outcome: "Delivered a production-ready MVP with foundations for scale.",
    isPlaceholder: true,
    placeholderNote:
      "PLACEHOLDER_PROJECT — Replace with real client/project information before launch.",
  },
  {
    slug: "placeholder-mobile-app",
    title: "Mobile Application",
    industry: "Healthcare",
    description:
      "A cross-platform mobile application with offline support, secure authentication, and real-time synchronization.",
    technologies: ["React Native", "Node.js", "MongoDB", "Firebase"],
    outcome: "Launched on iOS and Android with a unified codebase.",
    isPlaceholder: true,
    placeholderNote:
      "PLACEHOLDER_PROJECT — Replace with real client/project information before launch.",
  },
  {
    slug: "placeholder-enterprise-portal",
    title: "Enterprise Portal",
    industry: "Professional Services",
    description:
      "An enterprise client portal with role-based access, document management, and workflow automation.",
    technologies: ["React", "NestJS", "PostgreSQL", "Docker", "AWS"],
    outcome: "Modernized client workflows and reduced manual processing.",
    isPlaceholder: true,
    placeholderNote:
      "PLACEHOLDER_PROJECT — Replace with real client/project information before launch.",
  },
];

/** The Work section stays hidden everywhere until a real project is added here. */
export const publishedCaseStudies = caseStudies.filter((c) => !c.isPlaceholder);

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return publishedCaseStudies.find((c) => c.slug === slug);
}

export function getAllCaseStudySlugs(): string[] {
  return publishedCaseStudies.map((c) => c.slug);
}
