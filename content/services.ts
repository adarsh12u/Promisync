export type Service = {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  features: string[];
  icon: string;
};

export const services: Service[] = [
  {
    slug: "product-engineering",
    title: "Product Engineering",
    shortDescription:
      "Build robust digital products designed for real-world scale.",
    description:
      "We help companies design, build, and evolve digital products that are engineered for reliability, scalability, and long-term growth. From MVPs to enterprise platforms, we bring product thinking and engineering excellence together.",
    features: [
      "SaaS platforms",
      "Enterprise applications",
      "Custom software",
      "MVP development",
      "Product modernization",
    ],
    icon: "Layers",
  },
  {
    slug: "web-development",
    title: "Web Development",
    shortDescription:
      "High-performance websites and web applications built around business goals.",
    description:
      "We build modern web applications that are fast, accessible, and designed to convert. Our engineering approach prioritizes performance, maintainability, and user experience.",
    features: [
      "React",
      "Next.js",
      "TypeScript",
      "Modern web applications",
      "Progressive experiences",
    ],
    icon: "Globe",
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    shortDescription:
      "Beautiful, reliable mobile experiences for iOS and Android.",
    description:
      "We create mobile applications that feel native, perform reliably, and integrate seamlessly with your existing systems and workflows.",
    features: [
      "React Native",
      "Cross-platform applications",
      "Native integrations",
      "Mobile-first experiences",
    ],
    icon: "Smartphone",
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    shortDescription:
      "Design experiences people understand and enjoy using.",
    description:
      "We design digital experiences that are intuitive, accessible, and aligned with your business goals. From research to design systems, we bring clarity to complex products.",
    features: [
      "Product strategy",
      "UX research",
      "User flows",
      "UI design",
      "Design systems",
      "Prototyping",
    ],
    icon: "Palette",
  },
  {
    slug: "backend-cloud",
    title: "Backend & Cloud",
    shortDescription:
      "Secure and scalable foundations for modern products.",
    description:
      "We architect and build backend systems and cloud infrastructure that power reliable, secure, and scalable digital products.",
    features: [
      "APIs",
      "Backend architecture",
      "Databases",
      "Authentication",
      "Cloud architecture",
      "CI/CD",
    ],
    icon: "Cloud",
  },
  {
    slug: "ai-automation",
    title: "AI & Automation",
    shortDescription:
      "Use AI and automation to improve products and workflows.",
    description:
      "We integrate AI capabilities and intelligent automation into products and workflows — thoughtfully, with clear business value and responsible implementation.",
    features: [
      "AI integrations",
      "LLM integrations",
      "AI-powered features",
      "Intelligent workflows",
      "Automation",
    ],
    icon: "Bot",
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function getAllServiceSlugs(): string[] {
  return services.map((s) => s.slug);
}
