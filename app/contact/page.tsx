import { createMetadata } from "@/lib/seo/metadata";
import { siteConfig } from "@/lib/config/site";
import { PageHeader } from "@/components/shared/page-header";
import { Container, Section } from "@/components/ui/section";
import { ContactForm } from "@/components/contact/contact-form";

export const metadata = createMetadata({
  title: "Contact — Promisync",
  description:
    "Start a conversation with Promisync about your next software project. Tell us what you're building and we'll help you figure out the next step.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Let's build something great."
        description="Tell us about your project, timeline, and goals. We'll get back to you within one business day."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />
      <Section>
        <Container>
          <div className="grid gap-12 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <h2 className="text-xl font-semibold text-text-primary">
                Get in touch
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                Whether you have a detailed project brief or just an idea worth
                exploring, we&apos;d love to hear from you.
              </p>
              <div className="mt-8 space-y-4">
                <div>
                  <p className="text-sm font-medium text-text-primary">Email</p>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="mt-1 text-sm text-brand-primary hover:underline"
                  >
                    {siteConfig.email}
                  </a>
                </div>
                <div>
                  <p className="text-sm font-medium text-text-primary">LinkedIn</p>
                  <a
                    href={siteConfig.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 text-sm text-brand-primary hover:underline"
                  >
                    {siteConfig.name} on LinkedIn
                  </a>
                </div>
              </div>
            </div>
            <div className="lg:col-span-3">
              <div className="rounded-2xl border border-border bg-bg-card p-6 md:p-8">
                <ContactForm />
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
