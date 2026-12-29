"use client";

import { useState } from "react";
import Link from "next/link";
import {
  developmentServices,
  serviceFilters,
  type ServiceFilter,
} from "@/content/offerings";
import { FilterToggle } from "@/components/services/filter-toggle";
import { Button } from "@/components/ui/button";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/reveal";
import { Container } from "@/components/ui/section";
import { cn } from "@/lib/utils";

export function ServiceDirectory() {
  const [filter, setFilter] = useState<ServiceFilter>("all");
  const visible = developmentServices.filter(
    (service) => filter === "all" || service.category === filter
  );

  return (
    <section id="services" className="border-b border-border py-8 md:py-12">
      <Container className="flex flex-col gap-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal className="flex max-w-prose flex-col gap-2">
            <h2 className="text-balance text-2xl font-semibold leading-[30px] tracking-[-0.25px] text-text-primary md:text-[34px] md:leading-10 md:tracking-[-0.5px]">
              Software &amp; application development services.
            </h2>
            <p className="text-pretty text-[15px] leading-6 text-text-secondary">
              From responsive websites and full-stack web apps to native mobile,
              desktop, and custom enterprise software—built end to end by
              dedicated engineering squads.
            </p>
          </Reveal>

          <FilterToggle
            label="Filter development services"
            options={serviceFilters}
            value={filter}
            onChange={setFilter}
          />
        </div>

        {/* Keyed so the cards animate in again whenever the filter changes. */}
        <Stagger
          key={filter}
          className="grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {visible.map((service) => (
            <StaggerItem key={service.title}>
            <article className="flex h-full flex-col gap-3 rounded-xl border border-border bg-bg-card p-6 transition duration-300 hover:border-brand-primary hover:shadow-md motion-safe:hover:-translate-y-1">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-xl font-semibold leading-7 tracking-[-0.15px] text-text-primary">
                  {service.href ? (
                    <Link
                      href={service.href}
                      className="transition-colors hover:text-brand-primary"
                    >
                      {service.title}
                    </Link>
                  ) : (
                    service.title
                  )}
                </h3>
                {service.tag && (
                  <span
                    className={cn(
                      "font-mono text-[13px] font-bold leading-[18px] tracking-[0.25px] tabular-nums",
                      service.accent === "secondary"
                        ? "text-brand-secondary"
                        : "text-brand-primary"
                    )}
                  >
                    {service.tag}
                  </span>
                )}
              </div>
              <p className="text-pretty text-[15px] leading-6 text-text-secondary">
                {service.description}
              </p>
            </article>
            </StaggerItem>
          ))}
        </Stagger>

        <Button href="/contact" className="self-center">
          Start Your Software Project
        </Button>
      </Container>
    </section>
  );
}
