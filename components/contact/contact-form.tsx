"use client";

import { useState, type FormEvent } from "react";
import {
  focusAreas,
  teamSizes,
  type ContactFormData,
} from "@/lib/validation/contact";
import { siteConfig } from "@/lib/config/site";
import { trackFormSubmission } from "@/lib/analytics";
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
  slots,
}: {
  slots: { date: string; time: string }[];
}) {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errors, setErrors] = useState<FormErrors>({});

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
          {focusAreas.map((topic, index) => (
            <label
              key={topic}
              className={`relative cursor-pointer rounded-md border border-border bg-bg-secondary px-3.5 py-2 text-xs font-semibold tracking-[0.25px] text-text-primary transition-colors hover:border-brand-primary has-checked:border-brand-primary has-checked:bg-brand-primary has-checked:text-on-brand ${focusRing}`}
            >
              <input
                type="radio"
                name="topic"
                value={topic}
                defaultChecked={index === 0}
                className="sr-only"
              />
              {topic}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="flex flex-col gap-2">
        <legend className={legendClass}>2. Preferred 30-min slot (UTC)</legend>
        <div className="grid gap-2 sm:grid-cols-3">
          {slots.map((slot, index) => (
            <label
              key={slot.date}
              className={`group relative flex cursor-pointer flex-col gap-0.5 rounded-md border border-border bg-bg-secondary p-3 transition-colors hover:border-brand-primary has-checked:border-brand-primary has-checked:bg-surface-variant ${focusRing}`}
            >
              <input
                type="radio"
                name="slot"
                value={`${slot.date}, ${slot.time}`}
                defaultChecked={index === 0}
                className="sr-only"
              />
              <span className="text-xs font-semibold tracking-[0.25px] text-text-primary">
                {slot.date}
              </span>
              <span className="font-mono text-[13px] font-bold leading-[18px] tracking-[0.25px] tabular-nums text-text-secondary group-has-checked:text-brand-primary">
                {slot.time}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label="Full name" htmlFor="name" error={errors.name}>
          <Input
            {...fieldProps("name")}
            autoComplete="name"
            placeholder="Priya Nair"
            required
          />
        </FormField>
        <FormField label="Work email" htmlFor="email" error={errors.email}>
          <Input
            {...fieldProps("email")}
            type="email"
            autoComplete="email"
            placeholder="priya@acme.io"
            required
          />
        </FormField>
      </div>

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

      <FormField
        label="Project or infrastructure brief"
        htmlFor="brief"
        error={errors.brief}
      >
        <Textarea
          {...fieldProps("brief")}
          rows={3}
          placeholder="Tell us about your current stack, target launch window, or compliance requirements (HIPAA, SOC 2, PCI)..."
        />
      </FormField>

      {/* Honeypot field for spam protection */}
      <div className="sr-only" aria-hidden="true">
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col justify-between gap-4 border-t border-border pt-2 sm:flex-row sm:items-center">
        <span className="text-[13px] leading-5 text-text-secondary">
          Mutual NDA available before your consultation.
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
