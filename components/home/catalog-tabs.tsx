"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useRef, useState, type KeyboardEvent } from "react";
import { itServices, productDomains } from "@/content/offerings";
import { MaterialIcon } from "@/components/shared/material-icon";
import { OfferingCard } from "@/components/shared/offering-card";
import { Stagger, StaggerItem } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

const tabs = [
  {
    id: "services",
    label: "IT Services",
    icon: "dns",
    items: itServices,
    action: "tonal",
  },
  {
    id: "domains",
    label: "Product Domains",
    icon: "category",
    items: productDomains,
    action: "primary",
  },
] as const;

export function CatalogTabs() {
  const [active, setActive] = useState(0);
  const reducedMotion = useReducedMotion();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(event: KeyboardEvent, index: number) {
    const next = {
      ArrowRight: (index + 1) % tabs.length,
      ArrowLeft: (index - 1 + tabs.length) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    tabRefs.current[next]?.focus();
    setActive(next);
  }

  return (
    <div className="flex flex-col gap-8">
      <div
        role="tablist"
        aria-label="Promisync offerings"
        className="inline-flex gap-1 self-start rounded-md border border-border bg-bg-muted p-1"
      >
        {tabs.map((tab, index) => {
          const selected = index === active;
          return (
            <button
              key={tab.id}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={selected}
              aria-controls={`panel-${tab.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(index)}
              onKeyDown={(event) => onKeyDown(event, index)}
              className={cn(
                "relative isolate inline-flex cursor-pointer items-center gap-2 rounded-sm px-3 py-2.5 text-sm font-semibold tracking-[0.1px] transition-colors sm:px-5",
                selected
                  ? "text-on-brand"
                  : "text-text-secondary hover:text-text-primary"
              )}
            >
              {selected && (
                <motion.span
                  layoutId="catalog-tab"
                  className="absolute inset-0 -z-10 rounded-sm bg-brand-primary"
                  transition={{
                    duration: reducedMotion ? 0 : 0.3,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
              )}
              <MaterialIcon
                name={tab.icon}
                className="h-4 w-4 stroke-current stroke-[24]"
              />
              {tab.label}
            </button>
          );
        })}
      </div>

      {tabs.map((tab, index) => (
        <div
          key={tab.id}
          role="tabpanel"
          id={`panel-${tab.id}`}
          aria-labelledby={`tab-${tab.id}`}
          hidden={index !== active}
        >
          <Stagger className="grid items-stretch gap-6 md:grid-cols-2">
            {tab.items.map((item) => (
              <StaggerItem key={item.title}>
                <OfferingCard item={item} action={tab.action} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      ))}
    </div>
  );
}
