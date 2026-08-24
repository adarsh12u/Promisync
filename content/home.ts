export const capabilities = [
  "Product Engineering",
  "Web & Mobile",
  "Cloud & Backend",
  "AI & Automation",
  "UI/UX Design",
  "Long-Term Technology Partner",
] as const;

export const processSteps = [
  {
    number: "01",
    title: "Discover",
    description:
      "We understand your business, users, challenges, and goals.",
  },
  {
    number: "02",
    title: "Define",
    description:
      "We turn requirements into a clear product and technical strategy.",
  },
  {
    number: "03",
    title: "Design",
    description:
      "We create intuitive experiences and scalable design systems.",
  },
  {
    number: "04",
    title: "Build",
    description:
      "Our engineers transform the product vision into production-ready software.",
  },
  {
    number: "05",
    title: "Launch",
    description:
      "We test, optimize, deploy, and help you launch with confidence.",
  },
  {
    number: "06",
    title: "Evolve",
    description:
      "We continue improving the product as your business grows.",
  },
] as const;

export type TechnologyItem = {
  name: string;
  category: string;
  categoryId: string;
  descriptor: string;
  description: string;
  uses: string[];
  icon: string;
  featured?: boolean;
};

export type TechnologyCategory = {
  id: string;
  name: string;
  shortLabel: string;
  items: TechnologyItem[];
};

export const technologyCategories: TechnologyCategory[] = [
  {
    id: "frontend",
    name: "Frontend",
    shortLabel: "Frontend",
    items: [
      {
        name: "React",
        category: "Frontend",
        categoryId: "frontend",
        descriptor: "Component-driven interfaces",
        description:
          "Component-driven interfaces for scalable product experiences.",
        uses: ["Web Apps", "SaaS", "Platforms"],
        icon: "react",
        featured: true,
      },
      {
        name: "Next.js",
        category: "Frontend",
        categoryId: "frontend",
        descriptor: "Full-stack web applications",
        description:
          "Fast, scalable web applications with strong SEO and performance.",
        uses: ["Web Platforms", "SaaS", "Enterprise"],
        icon: "nextjs",
        featured: true,
      },
      {
        name: "TypeScript",
        category: "Frontend",
        categoryId: "frontend",
        descriptor: "Typed, maintainable codebases",
        description:
          "Typed foundations that improve reliability and long-term maintainability.",
        uses: ["Apps", "APIs", "Platforms"],
        icon: "typescript",
        featured: true,
      },
      {
        name: "Tailwind CSS",
        category: "Frontend",
        categoryId: "frontend",
        descriptor: "Utility-first design systems",
        description:
          "Efficient UI systems that stay consistent and easy to evolve.",
        uses: ["Design Systems", "Web UI"],
        icon: "tailwind",
        featured: true,
      },
    ],
  },
  {
    id: "backend",
    name: "Backend",
    shortLabel: "Backend",
    items: [
      {
        name: "Node.js",
        category: "Backend",
        categoryId: "backend",
        descriptor: "Scalable server runtimes",
        description:
          "Event-driven backends for APIs, services and real-time systems.",
        uses: ["APIs", "Services", "Realtime"],
        icon: "nodejs",
        featured: true,
      },
      {
        name: "NestJS",
        category: "Backend",
        categoryId: "backend",
        descriptor: "Structured API platforms",
        description:
          "Structured server architecture for complex product backends.",
        uses: ["Enterprise APIs", "Platforms"],
        icon: "nestjs",
        featured: true,
      },
      {
        name: "Express",
        category: "Backend",
        categoryId: "backend",
        descriptor: "Lightweight web services",
        description:
          "Lean service layers when speed and simplicity matter most.",
        uses: ["Microservices", "APIs"],
        icon: "express",
        featured: true,
      },
      {
        name: "REST APIs",
        category: "Backend",
        categoryId: "backend",
        descriptor: "Reliable service contracts",
        description:
          "Clear, reliable contracts between products and integrations.",
        uses: ["Integrations", "Mobile", "Web"],
        icon: "api",
      },
      {
        name: "GraphQL",
        category: "Backend",
        categoryId: "backend",
        descriptor: "Flexible data querying",
        description:
          "Flexible querying for complex client and platform data needs.",
        uses: ["Dashboards", "Platforms"],
        icon: "graphql",
      },
    ],
  },
  {
    id: "mobile",
    name: "Mobile",
    shortLabel: "Mobile",
    items: [
      {
        name: "React Native",
        category: "Mobile",
        categoryId: "mobile",
        descriptor: "Cross-platform mobile apps",
        description:
          "Shared mobile codebases with native performance and reach.",
        uses: ["iOS", "Android", "MVP"],
        icon: "react",
        featured: true,
      },
      {
        name: "iOS",
        category: "Mobile",
        categoryId: "mobile",
        descriptor: "Native Apple experiences",
        description:
          "Native integrations and polish for Apple platforms when needed.",
        uses: ["Mobile", "Integrations"],
        icon: "apple",
        featured: true,
      },
      {
        name: "Android",
        category: "Mobile",
        categoryId: "mobile",
        descriptor: "Native Android experiences",
        description:
          "Android-ready product experiences with reliable platform support.",
        uses: ["Mobile", "Integrations"],
        icon: "android",
        featured: true,
      },
    ],
  },
  {
    id: "data",
    name: "Database",
    shortLabel: "Data",
    items: [
      {
        name: "PostgreSQL",
        category: "Database",
        categoryId: "data",
        descriptor: "Relational data foundations",
        description:
          "Reliable relational storage for structured product data.",
        uses: ["SaaS", "Enterprise", "Analytics"],
        icon: "postgres",
        featured: true,
      },
      {
        name: "MongoDB",
        category: "Database",
        categoryId: "data",
        descriptor: "Flexible document storage",
        description:
          "Flexible document models for fast-moving product data.",
        uses: ["Content", "Products", "APIs"],
        icon: "mongodb",
        featured: true,
      },
      {
        name: "Redis",
        category: "Database",
        categoryId: "data",
        descriptor: "Caching and real-time data",
        description:
          "High-speed caching and real-time data for responsive systems.",
        uses: ["Caching", "Queues", "Sessions"],
        icon: "redis",
        featured: true,
      },
    ],
  },
  {
    id: "cloud",
    name: "Cloud & Infrastructure",
    shortLabel: "Cloud",
    items: [
      {
        name: "AWS",
        category: "Cloud",
        categoryId: "cloud",
        descriptor: "Cloud infrastructure at scale",
        description:
          "Cloud architecture for secure, scalable product infrastructure.",
        uses: ["Infrastructure", "Scale"],
        icon: "aws",
        featured: true,
      },
      {
        name: "Vercel",
        category: "Cloud",
        categoryId: "cloud",
        descriptor: "Edge delivery and deploys",
        description:
          "Fast delivery and deployment for modern web products.",
        uses: ["Web Apps", "Edge"],
        icon: "vercel",
        featured: true,
      },
      {
        name: "Docker",
        category: "Cloud",
        categoryId: "cloud",
        descriptor: "Consistent environments",
        description:
          "Consistent environments from local development to production.",
        uses: ["DevOps", "Deployments"],
        icon: "docker",
        featured: true,
      },
      {
        name: "CI/CD",
        category: "Cloud",
        categoryId: "cloud",
        descriptor: "Automated delivery pipelines",
        description:
          "Automated pipelines that keep releases reliable and frequent.",
        uses: ["Quality", "Delivery"],
        icon: "cicd",
        featured: true,
      },
    ],
  },
  {
    id: "ai",
    name: "AI & Automation",
    shortLabel: "AI",
    items: [
      {
        name: "OpenAI",
        category: "AI",
        categoryId: "ai",
        descriptor: "LLM-powered product features",
        description:
          "LLM capabilities integrated thoughtfully into product workflows.",
        uses: ["Assistants", "Search", "Content"],
        icon: "openai",
        featured: true,
      },
      {
        name: "LLM integrations",
        category: "AI",
        categoryId: "ai",
        descriptor: "Model orchestration layers",
        description:
          "Reliable model orchestration with clear product boundaries.",
        uses: ["Features", "Workflows"],
        icon: "llm",
        featured: true,
      },
      {
        name: "AI agents",
        category: "AI",
        categoryId: "ai",
        descriptor: "Task-oriented automation",
        description:
          "Task-oriented agents that support real product workflows.",
        uses: ["Ops", "Support", "Internal Tools"],
        icon: "agent",
      },
      {
        name: "Automation",
        category: "AI",
        categoryId: "ai",
        descriptor: "Workflow intelligence",
        description:
          "Automation that reduces manual work without adding complexity.",
        uses: ["Workflows", "Ops"],
        icon: "automation",
        featured: true,
      },
    ],
  },
];

export function getFeaturedTechnologies(): TechnologyItem[] {
  return technologyCategories.flatMap((category) =>
    category.items.filter((item) => item.featured)
  );
}

export function getTechnologiesByCategory(categoryId: string): TechnologyItem[] {
  if (categoryId === "all") return getFeaturedTechnologies();
  return (
    technologyCategories.find((category) => category.id === categoryId)
      ?.items ?? []
  );
}


export const differentiators = [
  {
    title: "Product Thinking",
    description: "We think beyond tickets and features.",
    icon: "Lightbulb",
  },
  {
    title: "Engineering Quality",
    description:
      "We build software that is maintainable, secure, and scalable.",
    icon: "Shield",
  },
  {
    title: "Transparent Communication",
    description:
      "Clear communication throughout the development lifecycle.",
    icon: "MessageSquare",
  },
  {
    title: "Senior Ownership",
    description: "Every project gets real technical ownership.",
    icon: "UserCheck",
  },
  {
    title: "Flexible Engagement",
    description:
      "Work with us for a complete product or extend your existing team.",
    icon: "GitBranch",
  },
  {
    title: "Long-Term Partnership",
    description: "We build relationships, not just releases.",
    icon: "Handshake",
  },
] as const;

export const engagementModels = [
  {
    title: "Build Your Product",
    description: "For companies starting a new product.",
    cta: "Build With Us",
    href: "/contact",
    icon: "Hammer",
  },
  {
    title: "Extend Your Team",
    description: "Add experienced engineers to your existing team.",
    cta: "Extend Your Team",
    href: "/contact",
    icon: "Users",
  },
  {
    title: "Dedicated Product Team",
    description:
      "A dedicated cross-functional team for long-term development.",
    cta: "Build a Team",
    href: "/contact",
    icon: "UsersRound",
  },
] as const;

export const values = [
  {
    title: "Build With Purpose",
    description: "Technology should solve real problems.",
    icon: "Target",
  },
  {
    title: "Stay Curious",
    description: "The best engineers keep learning.",
    icon: "BookOpen",
  },
  {
    title: "Own the Outcome",
    description:
      "We care about business results, not just completed tickets.",
    icon: "Award",
  },
  {
    title: "Keep It Simple",
    description: "Complexity should be earned, not introduced.",
    icon: "Minimize2",
  },
  {
    title: "Think Long Term",
    description: "Good software gets better over time.",
    icon: "Clock",
  },
] as const;

export const faqItems = [
  {
    question: "What type of software does Promisync build?",
    answer:
      "We build web applications, mobile apps, SaaS platforms, enterprise software, and custom digital products. Our focus is on products that need to be reliable, scalable, and well-designed.",
  },
  {
    question: "Can you build an MVP from scratch?",
    answer:
      "Yes. We help startups and businesses go from idea to MVP with a focus on building foundations that support future growth — not throwaway prototypes.",
  },
  {
    question: "Do you work with existing development teams?",
    answer:
      "Absolutely. We frequently work as an extension of existing engineering teams, providing additional capacity and specialized expertise.",
  },
  {
    question: "Can you take over an existing product?",
    answer:
      "Yes. We can take over existing products, assess the codebase, and continue development with improved processes and engineering practices.",
  },
  {
    question: "What technologies do you use?",
    answer:
      "We primarily work with React, Next.js, TypeScript, Node.js, React Native, PostgreSQL, MongoDB, and cloud platforms like AWS and Vercel. We choose technologies based on product requirements, not trends.",
  },
  {
    question: "Do you provide UI/UX design?",
    answer:
      "Yes. We offer full UI/UX design services including research, user flows, interface design, design systems, and prototyping.",
  },
  {
    question: "Can you provide ongoing maintenance and development?",
    answer:
      "Yes. Many of our client relationships are long-term partnerships where we continue to improve, maintain, and evolve products after launch.",
  },
  {
    question: "How does a project usually start?",
    answer:
      "It starts with a conversation. Tell us what you're building, where you're stuck, or where you want to go. We'll discuss your goals, timeline, and budget, then propose a clear path forward.",
  },
] as const;

// PLACEHOLDER_TESTIMONIAL — Replace with real testimonials before launch.
export const testimonials = [
  {
    quote:
      "PLACEHOLDER_TESTIMONIAL — Replace with real client testimonial before launch.",
    author: "Client Name",
    role: "Role, Company",
    isPlaceholder: true,
  },
] as const;
