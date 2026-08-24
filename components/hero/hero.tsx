import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/section";
import { ProductEngineVisual } from "@/components/svg/product-engine";
import { Reveal } from "@/components/ui/reveal";

export function Hero() {
  return (
    <section className="section-dark relative overflow-hidden pt-32 pb-16 md:pt-40 md:pb-24">
      <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-50" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-32 top-20 h-[420px] w-[420px] rounded-full bg-brand-primary/20 blur-[120px]" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-[360px] w-[360px] rounded-full bg-brand-secondary/20 blur-[100px]" aria-hidden="true" />

      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14 xl:gap-16">
          <Reveal>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-brand-primary">
              Product Engineering · Software Development
            </p>
            <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
              We build digital products that move businesses forward.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#A8B0BE]">
              Promisync helps ambitious businesses turn ideas into reliable,
              scalable digital products — from strategy and design to
              engineering and long-term growth.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button href="/contact" size="lg">
                Start a Project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="/work" variant="secondary" size="lg">
                Explore Our Work
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.15} className="lg:justify-self-end lg:w-full lg:max-w-[520px]">
            <ProductEngineVisual />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
