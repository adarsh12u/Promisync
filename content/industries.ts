export type Industry = {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  capabilities: string[];
  icon: string;
};

export const industries: Industry[] = [
  {
    slug: "healthcare",
    title: "Healthcare & Clinics",
    shortDescription: "Digital solutions for healthcare organizations and health tech.",
    description:
      "We build software for healthcare organizations and health technology companies — with attention to usability, data security, and regulatory considerations.",
    capabilities: [
      "Patient-facing applications",
      "Clinical workflow tools",
      "Health data platforms",
      "Telehealth solutions",
    ],
    icon: "HeartPulse",
  },
  {
    slug: "fintech",
    title: "FinTech",
    shortDescription: "Secure financial technology and payment solutions.",
    description:
      "We develop financial technology products with a focus on security, reliability, and user trust — from payment platforms to financial management tools.",
    capabilities: [
      "Payment platforms",
      "Financial dashboards",
      "Compliance-aware architecture",
      "API integrations",
    ],
    icon: "Landmark",
  },
  {
    slug: "ecommerce",
    title: "E-Commerce & Retail",
    shortDescription: "Commerce platforms and retail technology.",
    description:
      "We build e-commerce platforms and retail technology that drive conversions, streamline operations, and scale with your business.",
    capabilities: [
      "Online storefronts",
      "Inventory management",
      "Order fulfillment systems",
      "Customer experience platforms",
    ],
    icon: "ShoppingCart",
  },
  {
    slug: "saas",
    title: "SaaS & Startups",
    shortDescription: "Subscription platforms and B2B software products.",
    description:
      "We specialize in building SaaS products — from multi-tenant architecture to billing integration, onboarding flows, and analytics dashboards.",
    capabilities: [
      "Multi-tenant architecture",
      "Subscription billing",
      "Admin dashboards",
      "API platforms",
    ],
    icon: "CloudCog",
  },
  {
    slug: "logistics",
    title: "Logistics",
    shortDescription: "Supply chain and logistics technology.",
    description:
      "We build logistics and supply chain software that improves visibility, coordination, and operational efficiency.",
    capabilities: [
      "Fleet management",
      "Route optimization",
      "Warehouse systems",
      "Tracking platforms",
    ],
    icon: "Truck",
  },
  {
    slug: "education",
    title: "Education & Training",
    shortDescription: "EdTech platforms and learning management systems.",
    description:
      "We create educational technology that makes learning accessible, engaging, and measurable — for institutions, startups, and corporate training.",
    capabilities: [
      "Learning management systems",
      "Interactive content platforms",
      "Assessment tools",
      "Student portals",
    ],
    icon: "GraduationCap",
  },
  {
    slug: "professional-services",
    title: "Professional Services",
    shortDescription: "Tools for consulting, legal, and service businesses.",
    description:
      "We build software for professional services firms — client portals, project management tools, and workflow automation that improve delivery and client experience.",
    capabilities: [
      "Client portals",
      "Project management",
      "Document workflows",
      "Billing integration",
    ],
    icon: "Briefcase",
  },
  {
    slug: "pet-veterinary",
    title: "Pet & Veterinary Technology",
    shortDescription: "Software for pet care and veterinary practices.",
    description:
      "We build technology for pet care businesses and veterinary practices — appointment systems, pet health records, and client communication platforms.",
    capabilities: [
      "Appointment scheduling",
      "Pet health records",
      "Client communication",
      "Practice management",
    ],
    icon: "PawPrint",
  },
];

export function getIndustryBySlug(slug: string): Industry | undefined {
  return industries.find((i) => i.slug === slug);
}

export function getAllIndustrySlugs(): string[] {
  return industries.map((i) => i.slug);
}
