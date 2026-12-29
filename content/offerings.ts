import type { MaterialIconName } from "@/components/shared/material-icon";

// Figures and compliance claims in this file come from the Stitch design.
// Confirm each one is accurate before publishing.

export type Offering = {
  title: string;
  metric?: string;
  description: string;
  meta: string;
  cta?: string;
  icon: MaterialIconName;
  accent: "primary" | "secondary";
};

export const itServices: Offering[] = [
  {
    title: "Custom Product & SaaS Engineering",
    metric: "End-to-End Delivery",
    description:
      "Full-cycle design, API development, and frontend/backend engineering for SaaS platforms, web portals, and mobile apps.",
    meta: "Web · Mobile · APIs",
    cta: "Plan Your Project",
    icon: "code_blocks",
    accent: "primary",
  },
  {
    title: "Managed Cloud & SRE",
    metric: "Day & Night Monitoring",
    description:
      "We set up, run, and monitor your cloud servers day and night, with backups ready so your website and apps stay fast and online.",
    meta: "AWS · GCP · Azure",
    cta: "Get Cloud Support",
    icon: "cloud_done",
    accent: "primary",
  },
  {
    title: "AI & RAG Systems Integration",
    metric: "Grounded & Auditable",
    description:
      "Custom RAG pipelines, smart document search, AI browser extensions, and private LLM workflows connected to your business data.",
    meta: "RAG · Agents · Extensions",
    cta: "Explore AI Options",
    icon: "neurology",
    accent: "primary",
  },
  {
    title: "Zero-Trust Security & SOC",
    metric: "Protection & Audit Prep",
    description:
      "We watch your systems for threats, fix weak spots before attackers find them, and prepare your business for security audits.",
    meta: "SOC 2 · HIPAA · PCI",
    cta: "Request a Security Check",
    icon: "shield_lock",
    accent: "primary",
  },
];

export const productDomains: Offering[] = [
  {
    title: "E-Commerce & Retail",
    metric: "High-Volume Checkout",
    description:
      "Custom storefronts, multi-vendor marketplaces, live inventory sync, and reliable payment gateway integrations built for peak traffic.",
    meta: "B2C · B2B · Marketplaces",
    cta: "Plan Your Online Store",
    icon: "shopping_cart",
    accent: "secondary",
  },
  {
    title: "Healthcare & Telemedicine",
    metric: "HIPAA-Ready Architecture",
    description:
      "Patient portals, telehealth scheduling, health record (EHR) integrations, and encrypted clinical dashboards designed for strict compliance.",
    meta: "EHR · Telehealth · Portals",
    cta: "Plan Your Health App",
    icon: "medical_services",
    accent: "secondary",
  },
  {
    title: "Learning Management Systems (LMS)",
    metric: "Cohort & Self-Paced",
    description:
      "Interactive courses, live virtual classrooms, online tests, and certification tracking for EdTech and enterprise training.",
    meta: "EdTech · Enterprise Training",
    cta: "Plan Your Learning Platform",
    icon: "school",
    accent: "secondary",
  },
  {
    title: "AI Browser Extensions",
    metric: "Chrome & Edge Native",
    description:
      "AI copilots and sidebars that automate everyday browser tasks and securely connect your web tools to AI models.",
    meta: "Manifest V3 · Copilots",
    cta: "Plan Your Extension",
    icon: "extension",
    accent: "secondary",
  },
  {
    title: "RAG Systems & Knowledge AI",
    metric: "Citation-Grounded Search",
    description:
      "Private AI search across your own documents, with vector search, role-based access control, and a source for every answer.",
    meta: "Vector DB · Private LLMs",
    cta: "Plan Your AI Search",
    icon: "psychology",
    accent: "secondary",
  },
  {
    title: "SaaS Products & Mobile Apps",
    metric: "iOS · Android · Web",
    description:
      "Multi-tenant SaaS applications, subscription billing, and cross-platform mobile apps built to stay fast as you grow.",
    meta: "Multi-Tenant · Native Mobile",
    cta: "Plan Your App",
    icon: "smartphone",
    accent: "secondary",
  },
];

// Each industry maps to one or more entries in productDomains.
export const targetIndustries = [
  {
    title: "E-Commerce & Retail",
    description:
      "Online stores, marketplaces, stock management, and secure payments.",
    tag: "Stores & Payments",
    href: "/industries/ecommerce",
    icon: "shopping_cart",
  },
  {
    title: "Healthcare & Clinics",
    description:
      "Patient portals, online appointments, video consultations, and health records.",
    tag: "Patient Portals",
    href: "/industries/healthcare",
    icon: "medical_services",
  },
  {
    title: "Education & Training",
    description:
      "Learning platforms with live classes, online tests, and certificates.",
    tag: "LMS Platforms",
    href: "/industries/education",
    icon: "school",
  },
  {
    title: "SaaS & Startups",
    description:
      "Web and mobile apps with user accounts, subscriptions, and cloud hosting.",
    tag: "Web & Mobile Apps",
    href: "/industries/saas",
    icon: "rocket_launch",
  },
  {
    title: "Professional Services",
    description:
      "AI search across your documents, browser assistants, and client portals.",
    tag: "AI & RAG Tools",
    href: "/industries/professional-services",
    icon: "business_center",
  },
] as const;

// Services page

export const domainFilters = [
  { id: "all", label: "All Domains" },
  { id: "ai", label: "AI & RAG" },
  { id: "regulated", label: "Healthcare & LMS" },
  { id: "commerce", label: "Commerce & SaaS" },
] as const;

export type DomainFilter = (typeof domainFilters)[number]["id"];

export const domainDirectory: (Offering & {
  category: Exclude<DomainFilter, "all">;
})[] = [
  {
    category: "commerce",
    title: "E-Commerce & Retail",
    description:
      "Multi-vendor marketplaces, headless storefronts, real-time inventory sync, and resilient payment gateway orchestration.",
    meta: "Stripe · Headless · ERP",
    icon: "shopping_cart",
    accent: "secondary",
  },
  {
    category: "regulated",
    title: "Healthcare & Telemedicine",
    metric: "HIPAA & HL7/FHIR",
    description:
      "Patient portals, encrypted video triage, EHR data pipelines, and BAA-ready cloud enclaves with full audit logging.",
    meta: "EHR · Telehealth · BAA",
    icon: "medical_services",
    accent: "primary",
  },
  {
    category: "regulated",
    title: "Learning Management (LMS)",
    metric: "SCORM · xAPI · Live",
    description:
      "Cohort classrooms, interactive course builders, proctored assessments, and automated certification tracking at scale.",
    meta: "EdTech · Enterprise",
    icon: "school",
    accent: "primary",
  },
  {
    category: "ai",
    title: "AI Browser Extensions",
    metric: "Manifest V3 Copilots",
    description:
      "Context-aware Chrome and Edge sidebars, DOM workflow automation, and secure enterprise browser agents synced to your APIs.",
    meta: "Chrome · Edge · LLM",
    icon: "extension",
    accent: "secondary",
  },
  {
    category: "ai",
    title: "RAG Systems & Knowledge AI",
    metric: "Grounded Citations",
    description:
      "Private document ingestion, hybrid vector search, role-based retrieval permissions, and auditable source citations.",
    meta: "Vector DB · Private LLM",
    icon: "psychology",
    accent: "secondary",
  },
  {
    category: "commerce",
    title: "SaaS Products & Mobile Apps",
    metric: "iOS · Android · Web",
    description:
      "Multi-tenant B2B SaaS platforms, metered billing, offline-capable mobile apps, and real-time collaborative workspaces.",
    meta: "React Native · Flutter",
    icon: "smartphone",
    accent: "primary",
  },
];

export const serviceFilters = [
  { id: "all", label: "All Services" },
  { id: "web", label: "Web" },
  { id: "apps", label: "Mobile & Desktop" },
  { id: "custom", label: "Custom & AI" },
] as const;

export type ServiceFilter = (typeof serviceFilters)[number]["id"];

export const developmentServices: {
  category: Exclude<ServiceFilter, "all">;
  title: string;
  tag?: string;
  description: string;
  accent: "primary" | "secondary";
  /** Matching detail page, where one exists. */
  href?: string;
}[] = [
  {
    category: "web",
    title: "Website Development",
    tag: "Web & CMS",
    description:
      "Responsive corporate websites, high-converting landing pages, headless CMS architectures, and technical SEO optimization.",
    accent: "primary",
    href: "/services/web-development",
  },
  {
    category: "web",
    title: "Web App Development",
    tag: "Full-Stack",
    description:
      "Scalable SaaS platforms, customer portals, real-time analytics dashboards, and REST/GraphQL APIs built in React, Next.js, and Python.",
    accent: "primary",
  },
  {
    category: "apps",
    title: "Mobile App Development",
    tag: "iOS & Android",
    description:
      "Native and cross-platform mobile applications in React Native and Flutter with offline sync, biometrics, and App Store release ops.",
    accent: "secondary",
    href: "/services/mobile-app-development",
  },
  {
    category: "apps",
    title: "Desktop App Development",
    tag: "Win · Mac · Linux",
    description:
      "Fast cross-platform desktop applications built with Electron and Tauri featuring local-first storage, hardware access, and auto-updates.",
    accent: "primary",
  },
  {
    category: "custom",
    title: "Custom Software Engineering",
    tag: "Bespoke",
    description:
      "Tailored internal tools, workflow automation, third-party ERP/CRM integrations, and legacy system modernization.",
    accent: "secondary",
    href: "/services/product-engineering",
  },
  {
    category: "custom",
    title: "AI, Cloud & Support",
    description:
      "LLM & RAG feature integration, automated CI/CD cloud deployments, security hardening, and ongoing product maintenance.",
    accent: "primary",
    href: "/services/ai-automation",
  },
];
