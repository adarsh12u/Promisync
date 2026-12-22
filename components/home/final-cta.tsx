import { Container } from "@/components/ui/section";
import {
  MaterialIcon,
  type MaterialIconName,
} from "@/components/shared/material-icon";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";

export function FinalCTA({
  title = "Have a project in mind?",
  description = "Tell us what you want to build or improve. We'll help you choose the right approach and plan the next step.",
  secondary = { label: "See Our Services", href: "/services" },
}: {
  title?: string;
  description?: string;
  secondary?: { label: string; href: string; icon?: MaterialIconName };
}) {
  return (
    <section id="consultation" className="bg-bg-secondary py-16 md:py-24">
      <Container>
        <Reveal className="flex flex-col justify-between gap-8 rounded-3xl border border-border bg-bg-card p-8 shadow-xs md:p-12 lg:flex-row lg:items-center">
          <div className="flex max-w-prose flex-col gap-2 lg:max-w-165">
            <h2 className="text-balance text-2xl font-semibold leading-[30px] tracking-[-0.25px] text-text-primary md:text-[34px] md:leading-10 md:tracking-[-0.5px]">
              {title}
            </h2>
            <p className="text-pretty text-[15px] leading-6 text-text-secondary">
              {description}
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-4">
            <Button href="/contact">Book a Consultation</Button>
            <Button href={secondary.href} variant="tonal">
              {secondary.icon && (
                <MaterialIcon
                  name={secondary.icon}
                  className="h-4 w-4 stroke-current stroke-[24]"
                />
              )}
              {secondary.label}
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
