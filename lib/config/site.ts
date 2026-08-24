export const siteConfig = {
  name: "Promisync",
  tagline: "Digital products. Built to move businesses forward.",
  description:
    "Promisync builds scalable digital products, web applications, mobile apps, and custom software for ambitious businesses.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://promisync.com",
  email: process.env.CONTACT_EMAIL ?? "hello@promisync.com",
  linkedin: "https://linkedin.com/company/promisync",
  location: "Global",
  ogImage: "/images/og-default.jpg",
} as const;

export const navLinks = [
  { label: "Services", href: "/services" },
  { label: "Solutions", href: "/solutions" },
  { label: "Industries", href: "/industries" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/insights" },
] as const;

export const footerLinks = {
  company: [
    { label: "About", href: "/about" },
    { label: "Work", href: "/work" },
    { label: "Careers", href: "/contact" },
    { label: "Insights", href: "/insights" },
  ],
  services: [
    { label: "Product Engineering", href: "/services/product-engineering" },
    { label: "Web Development", href: "/services/web-development" },
    { label: "Mobile Development", href: "/services/mobile-app-development" },
    { label: "UI/UX Design", href: "/services/ui-ux-design" },
    { label: "Cloud & Backend", href: "/services/backend-cloud" },
    { label: "AI & Automation", href: "/services/ai-automation" },
  ],
} as const;
