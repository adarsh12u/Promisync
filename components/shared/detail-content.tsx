import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { MaterialIcon } from "@/components/shared/material-icon";
import { Button } from "@/components/ui/button";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/reveal";
import { Container } from "@/components/ui/section";

const callPoints = [
  "A 30-minute call with an engineer",
  "Advice on the right approach for your business",
  "A clear plan with scope and timeline",
];

/** Shared body for the service, solution, and industry detail pages. */
export function DetailContent({
  icon,
  description,
  listTitle,
  items,
}: {
  icon: string;
  description: string;
  listTitle: string;
  items: string[];
}) {
  return (
    <section className="border-b border-border py-12 md:py-16">
      <Container className="grid items-start gap-8 lg:grid-cols-12">
        <div className="flex flex-col gap-8 lg:col-span-8">
          <Reveal className="flex flex-col gap-4 sm:flex-row sm:gap-6">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-surface-variant text-brand-primary">
              <DynamicIcon name={icon} className="h-7 w-7" />
            </span>
            <p className="text-pretty text-lg leading-7 text-text-secondary">
              {description}
            </p>
          </Reveal>

          <div className="flex flex-col gap-4">
            <h2 className="text-2xl font-semibold leading-[30px] tracking-[-0.25px] text-text-primary">
              {listTitle}
            </h2>
            <Stagger className="grid gap-4 sm:grid-cols-2">
              {items.map((item) => (
                <StaggerItem
                  key={item}
                  className="flex items-center gap-3 rounded-xl border border-border bg-bg-card p-5 shadow-xs"
                >
                  <MaterialIcon
                    name="check_circle"
                    className="h-6 w-6 shrink-0 text-brand-primary"
                  />
                  <span className="text-base font-semibold leading-6 text-text-primary">
                    {item}
                  </span>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>

        <aside className="flex flex-col gap-4 rounded-xl border border-border bg-bg-card p-6 shadow-xs lg:sticky lg:top-24 lg:col-span-4">
          <h2 className="text-xl font-semibold leading-7 tracking-[-0.15px] text-text-primary">
            Talk to us about your project
          </h2>
          <ul className="flex flex-col gap-3">
            {callPoints.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <MaterialIcon
                  name="check"
                  className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary"
                />
                <span className="text-[13px] leading-5 text-text-secondary">
                  {point}
                </span>
              </li>
            ))}
          </ul>
          <Button href="/contact" className="mt-2 w-full">
            Book a Consultation
          </Button>
        </aside>
      </Container>
    </section>
  );
}
