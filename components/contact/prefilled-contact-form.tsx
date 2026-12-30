"use client";

import { useSearchParams } from "next/navigation";
import { readEnquiry } from "@/lib/enquiry";
import { ContactForm } from "@/components/contact/contact-form";

/** Contact form that starts with the choices carried in the page link. */
export function PrefilledContactForm({ renderedAt }: { renderedAt: number }) {
  const params = useSearchParams();
  return (
    <ContactForm
      key={params.toString()}
      renderedAt={renderedAt}
      prefill={readEnquiry(params)}
    />
  );
}
