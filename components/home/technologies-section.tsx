"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  getTechnologiesByCategory,
  technologyCategories,
} from "@/content/home";
import { Container, Section } from "@/components/ui/section";
import { TechnologyFlipTile } from "@/components/home/technology-flip-tile";
import { cn } from "@/lib/utils";

const filters = [
  { id: "all", label: "All" },
  ...technologyCategories.map((category) => ({
    id: category.id,
    label: category.shortLabel,
  })),
];

export function TechnologiesSection() {
  const [activeFilter, setActiveFilter] = useState("ai");

  const technologies = useMemo(
    () => getTechnologiesByCategory(activeFilter),
    [activeFilter]
  );

  return (
    <Section tone="muted" id="technology" className="py-20 md:py-24">
      <Container>
        <div className="mb-8 max-w-2xl md:mb-10">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand-primary">
            Our technology
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-text-primary sm:text-4xl lg:text-[2.5rem] lg:leading-[1.15]">
            Built with technologies modern products depend on.
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-text-secondary md:text-base">
            We choose technologies based on the product, performance
            requirements and long-term goals — not simply because they&apos;re
            trending.
          </p>
        </div>

        <div
          className="mb-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-border pb-4 md:mb-8"
          role="tablist"
          aria-label="Technology categories"
        >
          {filters.map((filter) => {
            const selected = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveFilter(filter.id)}
                className={cn(
                  "relative pb-1 text-xs font-semibold uppercase tracking-[0.14em] transition-colors duration-200",
                  selected
                    ? "text-brand-primary"
                    : "text-text-muted hover:text-text-secondary"
                )}
              >
                {filter.label}
                {selected && (
                  <span
                    className="absolute inset-x-0 -bottom-[17px] h-0.5 rounded-full bg-gradient-to-r from-brand-primary to-brand-secondary"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {technologies.map((tech) => (
            <li key={`${tech.categoryId}-${tech.name}`}>
              <TechnologyFlipTile tech={tech} />
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-col gap-6 border-t border-border pt-8 md:mt-10 md:flex-row md:items-end md:justify-between md:gap-10">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-primary">
              The right stack for the right product
            </p>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              We select technologies around your product&apos;s requirements,
              scalability, maintainability and long-term roadmap.
            </p>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary transition-colors hover:text-brand-secondary"
          >
            View all capabilities
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </Section>
  );
}
