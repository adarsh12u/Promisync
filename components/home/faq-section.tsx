"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqItems } from "@/content/home";
import { cn } from "@/lib/utils";
import { Container, Section } from "@/components/ui/section";

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <Section tone="muted">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-brand-primary">
              FAQ
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-text-primary md:text-4xl">
              Questions before we build?
            </h2>
            <p className="mt-4 text-text-secondary">
              Clear answers about how Promisync works with founders, product
              teams, and growing businesses.
            </p>
          </div>

          <div className="divide-y divide-border overflow-hidden rounded-3xl border border-border bg-bg-card shadow-[var(--shadow-card)] lg:col-span-8">
            {faqItems.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    className="flex w-full min-h-[56px] items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-surface-hover"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${index}`}
                  >
                    <span className="text-sm font-semibold text-text-primary md:text-base">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={cn(
                        "h-5 w-5 shrink-0 text-text-muted transition-transform duration-200",
                        isOpen && "rotate-180"
                      )}
                      aria-hidden="true"
                    />
                  </button>
                  <div
                    id={`faq-panel-${index}`}
                    role="region"
                    className={cn(
                      "grid transition-all duration-300",
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-5 text-sm leading-relaxed text-text-secondary">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </Section>
  );
}
