"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle, AlertCircle } from "lucide-react";
import {
  budgetOptions,
  timelineOptions,
  sourceOptions,
  type ContactFormData,
} from "@/lib/validation/contact";
import { trackFormSubmission } from "@/lib/analytics";
import { Button } from "@/components/ui/button";
import { Input, Textarea, Select, FormField } from "@/components/ui/form";

type FormStatus = "idle" | "loading" | "success" | "error";

type FormErrors = Partial<Record<keyof ContactFormData, string>>;

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errors, setErrors] = useState<FormErrors>({});

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrors({});

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        if (result.errors) {
          setErrors(result.errors);
        }
        setStatus("error");
        return;
      }

      trackFormSubmission("contact");
      setStatus("success");
      (e.target as HTMLFormElement).reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-green-500/20 bg-green-500/5 p-8 text-center">
        <CheckCircle className="mx-auto h-12 w-12 text-green-400" aria-hidden="true" />
        <h3 className="mt-4 text-xl font-semibold text-text-primary">
          Thanks — we&apos;ve received your message.
        </h3>
        <p className="mt-2 text-text-secondary">
          We&apos;ll be in touch soon.
        </p>
        <Button
          variant="secondary"
          className="mt-6"
          onClick={() => setStatus("idle")}
        >
          Send another inquiry
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <FormField label="Name" htmlFor="name" error={errors.name} required>
          <Input id="name" name="name" autoComplete="name" required />
        </FormField>
        <FormField label="Work Email" htmlFor="email" error={errors.email} required>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
          />
        </FormField>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <FormField label="Company" htmlFor="company" error={errors.company} required>
          <Input id="company" name="company" autoComplete="organization" required />
        </FormField>
        <FormField label="Phone" htmlFor="phone" error={errors.phone}>
          <Input id="phone" name="phone" type="tel" autoComplete="tel" />
        </FormField>
      </div>

      <FormField
        label="What are you looking to build?"
        htmlFor="project"
        error={errors.project}
        required
      >
        <Textarea id="project" name="project" required rows={4} />
      </FormField>

      <div className="grid gap-6 sm:grid-cols-2">
        <FormField label="Estimated Budget" htmlFor="budget" error={errors.budget} required>
          <Select id="budget" name="budget" required defaultValue="">
            <option value="" disabled>
              Select a range
            </option>
            {budgetOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </Select>
        </FormField>
        <FormField label="Timeline" htmlFor="timeline" error={errors.timeline} required>
          <Select id="timeline" name="timeline" required defaultValue="">
            <option value="" disabled>
              Select a timeline
            </option>
            {timelineOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </Select>
        </FormField>
      </div>

      <FormField label="How did you hear about us?" htmlFor="source" error={errors.source}>
        <Select id="source" name="source" defaultValue="">
          <option value="">Select an option</option>
          {sourceOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </Select>
      </FormField>

      {/* Honeypot field for spam protection */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      {status === "error" && !Object.keys(errors).length && (
        <div
          className="flex items-center gap-3 rounded-lg border border-red-500/20 bg-red-500/5 p-4 text-sm text-red-400"
          role="alert"
        >
          <AlertCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
          Something went wrong while sending your message. Please try again.
        </div>
      )}

      <Button type="submit" size="lg" disabled={status === "loading"} className="w-full sm:w-auto">
        {status === "loading" ? "Sending..." : "Send Project Inquiry"}
        {status !== "loading" && (
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        )}
      </Button>
    </form>
  );
}
