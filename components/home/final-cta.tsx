import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/config/site";
import { Container } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { CtaGlowPath } from "@/components/svg/cta-glow-path";

export function FinalCTA() {
  return (
    <section className="section-dark relative overflow-hidden py-20 md:py-28">
      <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-40" aria-hidden="true" />
      <CtaGlowPath />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-primary/20 blur-[100px]" aria-hidden="true" />

      <Container>
        <div className="relative mx-auto max-w-3xl text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-brand-primary">
            Let&apos;s talk
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-white md:text-5xl">
            Have an idea worth building?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-[#A8B0BE]">
            Tell us what you&apos;re building, where you&apos;re stuck, or where
            you want to go. We&apos;ll help you figure out the next step.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href="/contact" size="lg">
              Start a Conversation
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button
              href={`mailto:${siteConfig.email}`}
              variant="secondary"
              size="lg"
            >
              {siteConfig.email}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
