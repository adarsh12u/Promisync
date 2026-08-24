"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/content/services";
import { Container, Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import {
  ProductSystemVisual,
  type SystemFocus,
} from "@/components/svg/product-system";
import { cn } from "@/lib/utils";

const SERVICE_FOCUS: Record<string, SystemFocus> = {
  "product-engineering": "product-engineering",
  "web-development": "web-development",
  "mobile-app-development": "mobile-app-development",
  "ui-ux-design": "ui-ux-design",
  "backend-cloud": "backend-cloud",
  "ai-automation": "ai-automation",
};

export function ServicesSection() {
  const [activeSlug, setActiveSlug] = useState(services[0]?.slug ?? "product-engineering");
  const active = services.find((s) => s.slug === activeSlug) ?? services[0];
  const focus = SERVICE_FOCUS[activeSlug] ?? "product-engineering";

  return (
    <Section tone="light" id="services" className="py-24 md:py-32">
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial intro + service list */}
          <div className="lg:col-span-6">
            <Reveal>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-brand-primary">
                What we do
              </p>
              <h2 className="max-w-xl text-3xl font-bold tracking-tight text-text-primary sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
                Everything you need to turn an idea into a product.
              </h2>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-text-secondary md:text-lg">
                From strategy and design to engineering, cloud infrastructure
                and automation, Promisync brings the entire product lifecycle
                together under one team.
              </p>
            </Reveal>

            {/* Desktop interactive list */}
            <div
              className="mt-10 hidden border-t border-border md:block"
              role="listbox"
              aria-label="Services"
              aria-activedescendant={`service-option-${activeSlug}`}
            >
              {services.map((service, index) => {
                const isActive = service.slug === activeSlug;
                const number = String(index + 1).padStart(2, "0");

                return (
                  <div
                    key={service.slug}
                    role="option"
                    id={`service-option-${service.slug}`}
                    aria-selected={isActive}
                    tabIndex={0}
                    onMouseEnter={() => setActiveSlug(service.slug)}
                    onFocus={() => setActiveSlug(service.slug)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveSlug(service.slug);
                      }
                    }}
                    className={cn(
                      "group cursor-pointer border-b border-border py-5 transition-colors outline-none focus-visible:bg-surface-muted",
                      isActive && "bg-surface-muted/60"
                    )}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex min-w-0 flex-1 gap-4">
                        <span
                          className={cn(
                            "mt-1 shrink-0 text-xs font-bold tabular-nums tracking-wider",
                            isActive ? "text-brand-primary" : "text-text-muted"
                          )}
                        >
                          {number}
                        </span>
                        <div className="min-w-0">
                          <div className="flex items-center gap-3">
                            <h3
                              className={cn(
                                "text-lg font-semibold tracking-tight transition-colors md:text-xl",
                                isActive
                                  ? "text-text-primary"
                                  : "text-text-secondary group-hover:text-text-primary"
                              )}
                            >
                              {service.title}
                            </h3>
                          </div>
                          <div
                            className={cn(
                              "grid transition-all duration-300",
                              isActive
                                ? "mt-2 grid-rows-[1fr] opacity-100"
                                : "grid-rows-[0fr] opacity-0"
                            )}
                          >
                            <div className="overflow-hidden">
                              <p className="max-w-md text-sm leading-relaxed text-text-secondary">
                                {service.shortDescription}
                              </p>
                              <Link
                                href={`/services/${service.slug}`}
                                className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary"
                              >
                                Explore service
                                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                      <ArrowRight
                        className={cn(
                          "mt-1.5 h-4 w-4 shrink-0 transition-all",
                          isActive
                            ? "translate-x-0.5 text-brand-primary opacity-100"
                            : "text-text-muted opacity-40 group-hover:opacity-70"
                        )}
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Mobile accordion */}
            <div className="mt-8 space-y-2 md:hidden">
              {services.map((service, index) => {
                const isActive = service.slug === activeSlug;
                const number = String(index + 1).padStart(2, "0");

                return (
                  <div
                    key={service.slug}
                    className={cn(
                      "rounded-2xl border transition-colors",
                      isActive
                        ? "border-brand-primary/30 bg-surface-muted"
                        : "border-border bg-bg-card"
                    )}
                  >
                    <button
                      type="button"
                      aria-expanded={isActive}
                      onClick={() => setActiveSlug(service.slug)}
                      className="flex w-full items-center justify-between gap-3 px-4 py-4 text-left"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-bold text-brand-primary">
                          {number}
                        </span>
                        <span className="text-base font-semibold text-text-primary">
                          {service.title}
                        </span>
                      </div>
                      <ArrowRight
                        className={cn(
                          "h-4 w-4 text-brand-primary transition-transform",
                          isActive && "translate-x-0.5"
                        )}
                        aria-hidden="true"
                      />
                    </button>
                    {isActive && (
                      <div className="border-t border-border px-4 pb-4 pt-3">
                        <p className="text-sm leading-relaxed text-text-secondary">
                          {service.shortDescription}
                        </p>
                        <Link
                          href={`/services/${service.slug}`}
                          className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary"
                        >
                          Explore service
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Product system visual */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <Reveal delay={0.1}>
              <div className="mb-4 flex items-center justify-between gap-3">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">
                  Product system
                </p>
                <p className="truncate text-xs font-medium text-brand-primary">
                  {active?.title}
                </p>
              </div>
              <ProductSystemVisual active={focus} />
              <p className="mt-4 text-center text-xs leading-relaxed text-text-muted md:text-left">
                Hover or select a service to see how it connects across the
                product lifecycle.
              </p>
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
