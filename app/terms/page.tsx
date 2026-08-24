import { createMetadata } from "@/lib/seo/metadata";
import { PageHeader, Prose } from "@/components/shared/page-header";
import { Container, Section } from "@/components/ui/section";

export const metadata = createMetadata({
  title: "Terms of Service — Promisync",
  description: "Terms of service for the Promisync website.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <PageHeader
        title="Terms of Service"
        description="Last updated: January 2026"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Terms of Service" }]}
      />
      <Section>
        <Container>
          <Prose className="mx-auto max-w-3xl">
            <h2>Agreement to Terms</h2>
            <p>
              By accessing and using the Promisync website, you agree to be
              bound by these Terms of Service. If you do not agree, please do
              not use our website.
            </p>
            <h2>Use of Website</h2>
            <p>
              This website is provided for informational purposes about
              Promisync&apos;s software development and product engineering
              services. You may not use this website for any unlawful purpose or
              in any way that could damage or impair the site.
            </p>
            <h2>Intellectual Property</h2>
            <p>
              All content on this website, including text, graphics, logos, and
              design, is the property of Promisync and is protected by
              applicable intellectual property laws.
            </p>
            <h2>Project Engagements</h2>
            <p>
              Submitting a contact form or project inquiry does not create a
              binding agreement. Any software development engagement will be
              governed by a separate written agreement between Promisync and
              the client.
            </p>
            <h2>Disclaimer</h2>
            <p>
              This website and its content are provided &quot;as is&quot; without
              warranties of any kind. Promisync does not guarantee the accuracy
              or completeness of information on this website.
            </p>
            <h2>Limitation of Liability</h2>
            <p>
              Promisync shall not be liable for any indirect, incidental, or
              consequential damages arising from your use of this website.
            </p>
            <h2>Changes</h2>
            <p>
              We may update these Terms of Service from time to time. Continued
              use of the website after changes constitutes acceptance of the
              updated terms.
            </p>
            <h2>Contact</h2>
            <p>
              For questions about these Terms, contact us at hello@promisync.com.
            </p>
          </Prose>
        </Container>
      </Section>
    </>
  );
}
