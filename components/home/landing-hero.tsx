import Image from "next/image";
import { heroStatus, slaMetrics } from "@/content/offerings";
import { StatusPill } from "@/components/shared/status-pill";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/section";
import { cn } from "@/lib/utils";

export function LandingHero() {
  return (
    <section className="border-b border-border py-12 md:py-24">
      <Container className="grid items-center gap-8 lg:grid-cols-12">
        <div className="flex flex-col items-start gap-6 lg:col-span-7">
          <div className="animate-rise">
            <StatusPill>{heroStatus}</StatusPill>
          </div>

          <h1 className="animate-rise [animation-delay:80ms] text-balance text-[32px] font-bold leading-[38px] tracking-[-0.75px] text-text-primary md:text-[56px] md:leading-[62px] md:tracking-[-1.5px]">
            Engineering-led IT services and software built for scale-ups.
          </h1>

          <p className="animate-rise max-w-prose [animation-delay:160ms] text-pretty text-lg leading-7 text-text-secondary">
            Promisync pairs 24/7 managed cloud, security, and DevOps
            engineering with modular infrastructure products—giving high-growth
            teams enterprise reliability without building a massive internal ops
            org.
          </p>

          <div className="animate-rise flex flex-wrap items-center gap-4 pt-1 [animation-delay:240ms]">
            <Button href="/contact">Book a Consultation</Button>
            <Button href="#catalog" variant="secondary">
              Explore Services &amp; Products
            </Button>
          </div>

          <dl
            id="sla"
            className="animate-rise mt-2 grid w-full [animation-delay:320ms] grid-cols-3 gap-4 border-t border-border pt-6"
          >
            {slaMetrics.map((metric) => (
              <div key={metric.label} className="flex flex-col-reverse justify-end gap-1">
                <dt className="text-[13px] leading-5 text-text-secondary">
                  {metric.label}
                </dt>
                <dd
                  className={cn(
                    "whitespace-nowrap font-mono text-base font-bold leading-[26px] tracking-[-0.25px] tabular-nums sm:text-xl",
                    metric.accent ? "text-brand-secondary" : "text-brand-primary"
                  )}
                >
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className="group animate-rise overflow-hidden [animation-delay:200ms] rounded-xl border border-border bg-bg-card shadow-xs lg:col-span-5">
          <div className="overflow-hidden">
          <Image
            src="/images/hero-infrastructure.jpg"
            alt="Engineers at their desks beside a glass-walled server room"
            width={1376}
            height={768}
            preload
            sizes="(min-width: 1240px) 480px, (min-width: 1024px) 40vw, 100vw"
            className="aspect-[16/10] w-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105 lg:aspect-[4/3]"
          />
          </div>
          <figcaption className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-border px-6 py-4">
            <span className="text-xs font-semibold tracking-[0.25px] text-text-secondary">
              24/7 Global NOC
            </span>
            <span className="font-mono text-[13px] font-bold leading-[18px] tracking-[0.25px] text-brand-primary">
              US-EAST · EU-CENTRAL · AP-SG
            </span>
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}
