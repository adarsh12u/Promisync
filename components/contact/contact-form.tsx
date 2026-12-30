"use client";

import { useState, type FormEvent } from "react";
import type { ContactFormData } from "@/lib/validation/contact";
import {
  focusAreas,
  productTopics,
  teamSizes,
} from "@/lib/validation/contact-options";
import { siteConfig } from "@/lib/config/site";
import { trackFormSubmission } from "@/lib/analytics";
import { SlotPicker } from "@/components/contact/slot-picker";
import { MaterialIcon } from "@/components/shared/material-icon";
import { Button } from "@/components/ui/button";
import { Input, Textarea, Select, FormField } from "@/components/ui/form";

type FormStatus = "idle" | "loading" | "success" | "error";
type FormErrors = Partial<Record<keyof ContactFormData, string>>;

const legendClass =
  "text-sm font-semibold tracking-[0.1px] text-text-primary";
const focusRing =
  "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand-primary";

export function ContactForm({
  renderedAt,
  prefill,
}: {
  renderedAt: number;
  prefill?: { topic: (typeof focusAreas)[number]; brief: string };
}) {
  const firstTopic = prefill?.topic ?? focusAreas[0];
  const [topic, setTopic] = useState<string>(firstTopic);
  const isProduct = productTopics.includes(topic);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errors, setErrors] = useState<FormErrors>({});
  // Counts sent requests; changing the picker's key clears it with the form
  const [bookings, setBookings] = useState(0);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("loading");
    setErrors({});

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const result = await response.json();

      if (!response.ok) {
        setErrors(result.errors ?? {});
        setStatus("error");
        return;
      }

      trackFormSubmission("contact");
      setStatus("success");
      form.reset();
      setTopic(firstTopic);
      setBookings((count) => count + 1);
    } catch {
      setStatus("error");
    }
  }

  const fieldProps = (name: keyof ContactFormData) => ({
    id: name,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  return (
    <form
      id="booking-form"
      onSubmit={handleSubmit}
      noValidate
      className="relative flex flex-col gap-6 rounded-xl border border-border bg-bg-card p-6 shadow-xs md:p-8"
    >
      <fieldset className="flex flex-col gap-2">
        <legend className={legendClass}>1. Primary focus area</legend>
        <div className="flex flex-wrap gap-2">
          {focusAreas.map((area) => (
            <label
              key={area}
              className={`relative cursor-pointer rounded-md border border-border bg-bg-secondary px-3.5 py-2 text-xs font-semibold tracking-[0.25px] text-text-primary transition-colors hover:border-brand-primary has-checked:border-brand-primary has-checked:bg-brand-primary has-checked:text-on-brand ${focusRing}`}
            >
              <input
                type="radio"
                name="topic"
                value={area}
                defaultChecked={area === firstTopic}
                onChange={() => setTopic(area)}
                className="sr-only"
              />
              {area}
            </label>
          ))}
        </div>
        {isProduct && (
          <p className="text-[13px] leading-5 text-text-secondary">
            Tell us about your photos and the book you have in mind. We will go
            through designs, formats, prices, and delivery with you.
          </p>
        )}
      </fieldset>

      <SlotPicker
        key={bookings}
        renderedAt={renderedAt}
        error={errors.slot}
        onPick={() => setErrors((old) => ({ ...old, slot: undefined }))}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label="Full name" htmlFor="name" error={errors.name}>
          <Input
            {...fieldProps("name")}
            autoComplete="name"
            placeholder="Priya Nair"
            required
          />
        </FormField>
        <FormField label={isProduct ? "Email" : "Work email"} htmlFor="email" error={errors.email}>
          <Input
            {...fieldProps("email")}
            type="email"
            autoComplete="email"
            placeholder={isProduct ? "priya@example.com" : "priya@acme.io"}
            required
          />
        </FormField>
      </div>

      {!isProduct && (
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField label="Company" htmlFor="company" error={errors.company}>
            <Input
              {...fieldProps("company")}
              autoComplete="organization"
              placeholder="Acme Health"
            />
          </FormField>
          <FormField
            label="Engineering team size"
            htmlFor="teamSize"
            error={errors.teamSize}
          >
            <Select {...fieldProps("teamSize")}>
              {teamSizes.map((size) => (
                <option key={size}>{size}</option>
              ))}
            </Select>
          </FormField>
        </div>
      )}

      <FormField
        label={isProduct ? "About your book" : "Project or infrastructure brief"}
        htmlFor="brief"
        error={errors.brief}
      >
        <Textarea
          {...fieldProps("brief")}
          rows={isProduct ? 7 : 3}
          defaultValue={prefill?.brief}
          placeholder={
            isProduct
              ? "What is the occasion, roughly how many photos do you have, and when do you need it?"
              : "Tell us about your current stack, target launch window, or compliance requirements (HIPAA, SOC 2, PCI)..."
          }
        />
      </FormField>

      {/* Honeypot field for spam protection */}
      <div className="sr-only" aria-hidden="true">
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col justify-between gap-4 border-t border-border pt-2 sm:flex-row sm:items-center">
        <span className="text-[13px] leading-5 text-text-secondary">
          {isProduct
            ? "No need to send photos yet. We will tell you how."
            : "Mutual NDA available before your consultation."}
        </span>
        <Button
          type="submit"
          disabled={status === "loading"}
          className="shrink-0 cursor-pointer"
        >
          {status === "loading" ? "Sending..." : "Confirm Consultation"}
        </Button>
      </div>

      {status === "success" && (
        <div
          role="status"
          className="flex items-center gap-3 rounded-md border border-brand-primary bg-surface-variant p-4"
        >
          <MaterialIcon
            name="check_circle"
            className="h-6 w-6 shrink-0 text-brand-primary"
          />
          <p className="text-[13px] leading-5 text-text-primary">
            Consultation request received. We&apos;ll email you to confirm your
            selected slot.
          </p>
        </div>
      )}

      {status === "error" && !Object.keys(errors).length && (
        <p
          role="alert"
          className="rounded-md border border-red-700/40 p-4 text-[13px] leading-5 text-red-700 dark:text-red-400"
        >
          Something went wrong while sending your request. Please try again or
          email{" "}
          <a href={`mailto:${siteConfig.email}`} className="underline">
            {siteConfig.email}
          </a>
          .
        </p>
      )}
    </form>
  );
}
