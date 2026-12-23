export const siteConfig = {
  name: "Promisync",
  tagline: "Managed IT operations, zero-trust security, and domain-ready software engineering.",
  description:
    "Promisync is a software development company in Indore, India. We build websites, web and mobile apps, SaaS products and AI solutions for growing businesses.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://promisync.com",
  email: "hr@promisync.in",
  linkedin: "https://linkedin.com/company/promisync",
  address: {
    street: "Shreenath Tower, Near C3 Hospital, Vijay Nagar",
    city: "Indore",
    region: "Madhya Pradesh",
    country: "India",
  },
  ogImage: "/images/og-default.jpg",
} as const;

const { street, city, region, country } = siteConfig.address;
export const fullAddress = `${street}, ${city}, ${region}, ${country}`;

export const navLinks = [
  { label: "Services", href: "/services" },
  { label: "Products", href: "/services#domains" },
  { label: "Industries", href: "/#industries" },
] as const;

export const footerColumns = [
  {
    title: "Services",
    links: [
      { label: "Custom SaaS & Mobile", href: "/#catalog" },
      { label: "Managed Cloud & SRE", href: "/#catalog" },
      { label: "AI & RAG Integration", href: "/#catalog" },
      { label: "Zero-Trust Security", href: "/#catalog" },
    ],
  },
  {
    title: "Domains",
    links: [
      { label: "E-Commerce & Retail", href: "/services#domains" },
      { label: "Healthcare & LMS", href: "/services#domains" },
      { label: "AI Extensions & RAG", href: "/services#domains" },
      { label: "SaaS & Mobile Apps", href: "/services#domains" },
    ],
  },
  {
    title: "Trust",
    links: [
      { label: "99.99% SLA", href: "/#sla" },
      { label: "SOC 2 & HIPAA", href: "/#catalog" },
      { label: "Contact Engineering", href: "/contact" },
    ],
  },
] as const;

export const footerPages = [
  { label: "About", href: "/about" },
  { label: "Work", href: "/work" },
  { label: "Insights", href: "/insights" },
  { label: "Services", href: "/services" },
  { label: "Solutions", href: "/solutions" },
  { label: "Industries", href: "/industries" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
] as const;
