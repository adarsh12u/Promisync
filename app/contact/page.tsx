import { createMetadata } from "@/lib/seo/metadata";
import { fullAddress, siteConfig } from "@/lib/config/site";
import { ContactForm } from "@/components/contact/contact-form";
import { MaterialIcon } from "@/components/shared/material-icon";
import { StatusPill } from "@/components/shared/status-pill";
import { Container } from "@/components/ui/section";

export const metadata = createMetadata({
  title: "Book a Consultation — Promisync",
  description:
    "Book a 30-minute consultation with a Promisync lead engineer. Pick a focus area and time slot, and share your project context.",
  path: "/contact",
});

// Rebuilt hourly so the calendar starts from the right day.
export const revalidate = 3600;

const getRenderTime = () => Date.now();

const agenda = [
  "Bottleneck & compliance review of your current cloud, e-commerce, healthcare, or AI stack.",
  "Concrete target architecture diagram and milestone timeline (2–4 week sprint plan).",
  "Transparent fixed-scope or dedicated-squad pricing with contracted SLA terms.",
];

const channelLabel =
  "text-xs font-semibold tracking-[0.25px] text-text-primary";
const channelMono =
  "font-mono text-[13px] font-bold leading-[18px] tracking-[0.25px]";

export default function ContactPage() {
  return (
    <section className="py-12 md:py-16">
      <Container className="grid items-start gap-8 lg:grid-cols-12">
        <div className="animate-rise flex flex-col gap-6 lg:col-span-7">
          <div className="flex flex-col gap-2">
            <StatusPill>Principal Architects Available This Week</StatusPill>
            <h1 className="text-balance text-[28px] font-semibold leading-[34px] tracking-[-0.5px] text-text-primary md:text-[40px] md:leading-[46px] md:tracking-[-1px]">
              Book a consultation.
            </h1>
            <p className="max-w-prose text-pretty text-[15px] leading-6 text-text-secondary">
              Select your target domain or IT service, pick a date and
              time, and share your project context. You will meet directly with a
              lead engineer.
            </p>
          </div>
          <ContactForm renderedAt={getRenderTime()} />
        </div>

        <aside className="animate-rise flex [animation-delay:150ms] flex-col gap-6 lg:col-span-5">
          <article className="flex flex-col gap-4 rounded-xl border border-border bg-bg-card p-6 shadow-xs">
            <h2 className="text-xl font-semibold leading-7 tracking-[-0.15px] text-text-primary">
              Direct engineering channels
            </h2>
            <div className="flex items-start gap-3">
              <MaterialIcon
                name="mail"
                className="h-6 w-6 shrink-0 text-brand-primary"
              />
              <div className="flex flex-col">
                <span className={channelLabel}>Architecture &amp; Scoping</span>
                {[siteConfig.email, siteConfig.hrEmail].map((email) => (
                  <a
                    key={email}
                    href={`mailto:${email}`}
                    className={`${channelMono} text-brand-primary hover:underline`}
                  >
                    {email}
                  </a>
                ))}
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MaterialIcon
                name="support_agent"
                className="h-6 w-6 shrink-0 text-brand-secondary"
              />
              <div className="flex flex-col">
                <span className={channelLabel}>
                  24/7 NOC &amp; Incident Desk
                </span>
                <span className={`${channelMono} text-text-secondary`}>
                  &lt; 12 min P1 SLA · US / EU / AP
                </span>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MaterialIcon
                name="location_on"
                className="h-6 w-6 shrink-0 text-brand-primary"
              />
              <div className="flex flex-col">
                <span className={channelLabel}>Our Office</span>
                <address className="text-[13px] not-italic leading-5 text-text-secondary">
                  {fullAddress}
                </address>
              </div>
            </div>
          </article>

          <article className="flex flex-col gap-4 rounded-xl border border-border bg-bg-secondary p-6">
            <h2 className="text-xl font-semibold leading-7 tracking-[-0.15px] text-text-primary">
              What we cover in 30 minutes
            </h2>
            <ul className="flex flex-col gap-3">
              {agenda.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <MaterialIcon
                    name="check"
                    className="-mr-1 h-4 w-4 shrink-0 text-brand-primary"
                  />
                  <span className="text-[13px] leading-5 text-text-secondary">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </article>
        </aside>
      </Container>
    </section>
  );
}
