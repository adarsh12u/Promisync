import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/section";

export function LandingHero() {
  return (
    <section className="border-b border-border py-10 md:py-20">
      <Container className="grid items-center gap-8 lg:grid-cols-12">
        <div className="flex flex-col items-start gap-6 lg:col-span-7">
          <h1 className="text-balance text-[32px] font-bold leading-[38px] tracking-[-0.75px] text-text-primary md:text-[56px] md:leading-[62px] md:tracking-[-1.5px]">
            Engineering-led IT services and software built for scale-ups.
          </h1>

          <p className="animate-rise max-w-prose [animation-delay:160ms] text-pretty text-lg leading-7 text-text-secondary">
            We build your websites, apps, and AI tools, then keep them fast,
            secure, and online with 24/7 managed cloud and DevOps support. You
            get an experienced engineering team without having to hire one.
          </p>

          <div className="animate-rise flex flex-wrap items-center gap-4 pt-1 [animation-delay:240ms]">
            <Button href="/contact">Book a Consultation</Button>
            <Button href="#catalog" variant="secondary">
              Explore Services &amp; Products
            </Button>
          </div>
        </div>

        <figure className="group overflow-hidden rounded-xl border border-border bg-bg-card shadow-xs lg:col-span-5">
          <div className="overflow-hidden">
          <Image
            src="/images/hero-infrastructure.jpg"
            alt="Engineers at their desks beside a glass-walled server room"
            width={1376}
            height={768}
            preload
            fetchPriority="high"
            sizes="(min-width: 1240px) 480px, (min-width: 1024px) 40vw, 100vw"
            className="aspect-[16/10] w-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105"
          />
          </div>
          <figcaption className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-border px-6 py-4">
            <span className="text-xs font-semibold tracking-[0.25px] text-text-secondary">
              One team for all your tech
            </span>
            <span className="font-mono text-[13px] font-bold leading-[18px] tracking-[0.25px] text-brand-primary">
              Web · Apps · Cloud · AI
            </span>
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}
