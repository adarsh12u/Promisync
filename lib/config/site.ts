import { publishedCaseStudies } from "@/content/case-studies";

export const siteConfig = {
  name: "Promisync",
  tagline: "Managed IT operations, zero-trust security, and domain-ready software engineering.",
  description:
    "Promisync is a software development company in Indore, India. We build websites, web and mobile apps, SaaS products and AI solutions for growing businesses.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://promisync.in",
  email: "partners@promisync.in",
  linkedin: "https://linkedin.com/company/promisync",
  address: {
    street: "Shreenath Tower, Near C3 Hospital, Vijay Nagar",
    city: "Indore",
    region: "Madhya Pradesh",
    country: "India",
  },
  ogImage: "/images/og-logo.png",
} as const;

const { street, city, region, country } = siteConfig.address;
export const fullAddress = `${street}, ${city}, ${region}, ${country}`;

export const navLinks = [
  { label: "Services", href: "/services" },
  { label: "Products", href: "/products" },
  { label: "Kissa Photobooks", href: "/products/kissa" },
  { label: "Industries", href: "/industries" },
] as const;

/** Each link opens its own page, except SEO, which is a section of the services page. */
export const footerColumns = [
  {
    title: "Services",
    links: [
      { label: "Product Engineering", href: "/services/product-engineering" },
      { label: "Web Development", href: "/services/web-development" },
      { label: "Mobile App Development", href: "/services/mobile-app-development" },
      { label: "Backend & Cloud", href: "/services/backend-cloud" },
      { label: "AI & Automation", href: "/services/ai-automation" },
      { label: "SEO Services", href: "/services#seo" },
    ],
  },
  {
    title: "Industries",
    links: [
      { label: "E-Commerce & Retail", href: "/industries/ecommerce" },
      { label: "Healthcare & Clinics", href: "/industries/healthcare" },
      { label: "Education & Training", href: "/industries/education" },
      { label: "SaaS & Startups", href: "/industries/saas" },
      { label: "Professional Services", href: "/industries/professional-services" },
    ],
  },
  {
    title: "Trust",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
] as const;

export const footerPages = [
  { label: "About", href: "/about" },
  ...(publishedCaseStudies.length ? [{ label: "Work", href: "/work" }] : []),
  { label: "Insights", href: "/insights" },
  { label: "Services", href: "/services" },
  { label: "Products", href: "/products" },
  { label: "Solutions", href: "/solutions" },
  { label: "Industries", href: "/industries" },
] as const;
