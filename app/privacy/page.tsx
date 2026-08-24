import { createMetadata } from "@/lib/seo/metadata";
import { PageHeader, Prose } from "@/components/shared/page-header";
import { Container, Section } from "@/components/ui/section";

export const metadata = createMetadata({
  title: "Privacy Policy — Promisync",
  description: "Privacy policy for Promisync website and services.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        title="Privacy Policy"
        description="Last updated: January 2026"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
      />
      <Section>
        <Container>
          <Prose className="mx-auto max-w-3xl">
            <h2>Introduction</h2>
            <p>
              Promisync (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) respects your privacy.
              This Privacy Policy explains how we collect, use, and protect
              information when you visit our website or contact us.
            </p>
            <h2>Information We Collect</h2>
            <p>
              When you submit a contact form or project inquiry, we may collect
              your name, email address, company name, phone number, and
              information about your project requirements.
            </p>
            <p>
              We may also collect standard web analytics data such as pages
              visited, browser type, and device information when analytics are
              enabled.
            </p>
            <h2>How We Use Your Information</h2>
            <p>We use the information we collect to:</p>
            <ul>
              <li>Respond to your inquiries and project requests</li>
              <li>Communicate with you about our services</li>
              <li>Improve our website and services</li>
              <li>Comply with legal obligations</li>
            </ul>
            <h2>Data Sharing</h2>
            <p>
              We do not sell your personal information. We may share information
              with service providers who assist us in operating our website and
              business, subject to confidentiality obligations.
            </p>
            <h2>Data Retention</h2>
            <p>
              We retain contact inquiry data for as long as necessary to respond
              to your request and maintain business records, unless a longer
              retention period is required by law.
            </p>
            <h2>Your Rights</h2>
            <p>
              Depending on your location, you may have rights to access, correct,
              or delete your personal information. Contact us at hello@promisync.com
              to exercise these rights.
            </p>
            <h2>Contact</h2>
            <p>
              If you have questions about this Privacy Policy, please contact us
              at hello@promisync.com.
            </p>
          </Prose>
        </Container>
      </Section>
    </>
  );
}
