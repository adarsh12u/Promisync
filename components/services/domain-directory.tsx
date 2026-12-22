"use client";

import { useState } from "react";
import {
  domainDirectory,
  domainFilters,
  type DomainFilter,
} from "@/content/offerings";
import { OfferingCard } from "@/components/shared/offering-card";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/reveal";
import { Container } from "@/components/ui/section";
import { cn } from "@/lib/utils";

export function DomainDirectory() {
  const [filter, setFilter] = useState<DomainFilter>("all");
  const visible = domainDirectory.filter(
    (domain) => filter === "all" || domain.category === filter
  );

  return (
    <section
      id="domains"
      className="border-b border-border bg-bg-secondary py-8 md:py-12"
    >
      <Container className="flex flex-col gap-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal className="flex max-w-prose flex-col gap-2">
            <h2 className="text-balance text-2xl font-semibold leading-[30px] tracking-[-0.25px] text-text-primary md:text-[34px] md:leading-10 md:tracking-[-0.5px]">
              Product domains we engineer &amp; operate.
            </h2>
            <p className="text-pretty text-[15px] leading-6 text-text-secondary">
              Filter by track to inspect our reference architectures, compliance
              standards, and delivery scope.
            </p>
          </Reveal>

          <div
            role="group"
            aria-label="Filter product domains"
            className="inline-flex flex-wrap gap-1 self-start rounded-md border border-border bg-bg-muted p-1"
          >
            {domainFilters.map((option) => (
              <button
                key={option.id}
                type="button"
                aria-pressed={filter === option.id}
                onClick={() => setFilter(option.id)}
                className={cn(
                  "cursor-pointer rounded-sm px-4 py-2 text-sm font-semibold tracking-[0.1px] transition-colors",
                  filter === option.id
                    ? "bg-brand-primary text-on-brand"
                    : "text-text-secondary hover:text-text-primary"
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Keyed so the cards animate in again whenever the filter changes. */}
        <Stagger
          key={filter}
          className="grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {visible.map((domain) => (
            <StaggerItem key={domain.title}>
              <OfferingCard item={domain} action="link" />
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
