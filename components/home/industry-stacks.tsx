import Image from "next/image";
import Link from "next/link";
import { targetIndustries } from "@/content/offerings";
import { MaterialIcon } from "@/components/shared/material-icon";
import { Button } from "@/components/ui/button";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/reveal";
import { Container } from "@/components/ui/section";

export function IndustryStacks() {
  return (
    <section id="industries" className="border-b border-border py-16 md:py-24">
      <Container className="flex flex-col gap-8">
        <Reveal className="flex max-w-prose flex-col gap-2">
          <h2 className="text-balance text-[28px] font-semibold leading-[34px] tracking-[-0.5px] text-text-primary md:text-[40px] md:leading-[46px] md:tracking-[-1px]">
            Industries we build for.
          </h2>
          <p className="text-pretty text-[15px] leading-6 text-text-secondary">
            We design, build, and run software for businesses in these
            industries, using the same services and technology listed above.
          </p>
        </Reveal>

        <Stagger className="grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
          <StaggerItem className="group flex flex-col overflow-hidden rounded-xl border border-border bg-bg-card shadow-xs">
            <div className="relative min-h-44 flex-1 overflow-hidden">
              <Image
                src="/images/architecture-showcase.jpg"
                alt="Isometric model of connected server and security modules"
                fill
                sizes="(min-width: 1240px) 384px, (min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105"
              />
            </div>
            <p className="border-t border-border px-6 py-4 text-sm font-semibold tracking-[0.1px] text-text-primary">
              One team from idea to launch
            </p>
          </StaggerItem>

          {targetIndustries.map((industry) => (
            <StaggerItem key={industry.title}>
              <Link
                href={industry.href}
                className="group flex h-full flex-col justify-between gap-6 rounded-xl border border-border bg-bg-card p-6 shadow-xs transition duration-300 hover:border-brand-primary hover:shadow-md motion-safe:hover:-translate-y-1"
              >
                <div className="flex flex-col gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-md bg-surface-variant text-brand-primary transition duration-300 group-hover:bg-brand-primary group-hover:text-on-brand motion-safe:group-hover:scale-110">
                    <MaterialIcon name={industry.icon} className="h-6 w-6" />
                  </span>
                  <div className="flex flex-col gap-2">
                    <h3 className="text-xl font-semibold leading-7 tracking-[-0.15px] text-text-primary">
                      {industry.title}
                    </h3>
                    <p className="text-pretty text-[15px] leading-6 text-text-secondary">
                      {industry.description}
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-4 border-t border-border pt-4">
                  <span className="text-xs font-semibold tracking-[0.25px] text-text-secondary">
                    {industry.tag}
                  </span>
                  <MaterialIcon
                    name="arrow_forward"
                    className="h-5 w-5 shrink-0 text-brand-primary motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
                  />
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>

        <Button href="/industries" variant="secondary" className="self-center">
          View All Industries
        </Button>
      </Container>
    </section>
  );
}
