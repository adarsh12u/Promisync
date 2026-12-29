"use client";

import { useState } from "react";
import {
  domainDirectory,
  domainFilters,
  type DomainFilter,
} from "@/content/offerings";
import { FilterToggle } from "@/components/services/filter-toggle";
import { OfferingCard } from "@/components/shared/offering-card";
import { Button } from "@/components/ui/button";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/reveal";
import { Container } from "@/components/ui/section";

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
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal className="flex max-w-prose flex-col gap-2">
            <h2 className="text-balance text-2xl font-semibold leading-[30px] tracking-[-0.25px] text-text-primary md:text-[34px] md:leading-10 md:tracking-[-0.5px]">
              Product domains we engineer &amp; operate.
            </h2>
            <p className="text-pretty text-[15px] leading-6 text-text-secondary">
              Filter by track to inspect our reference architectures, compliance
              standards, and delivery scope.
            </p>
          </Reveal>

          <FilterToggle
            label="Filter product domains"
            options={domainFilters}
            value={filter}
            onChange={setFilter}
          />
        </div>

        {/* Keyed so the cards animate in again whenever the filter changes. */}
        <Stagger
          key={filter}
          className="grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {visible.map((domain) => (
            <StaggerItem key={domain.title}>
              <OfferingCard item={domain} />
            </StaggerItem>
          ))}
        </Stagger>

        <Button href="/contact" className="self-center">
          Plan Your Product
        </Button>
      </Container>
    </section>
  );
}
