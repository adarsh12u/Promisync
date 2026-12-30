import { MaterialIcon } from "@/components/shared/material-icon";

export function FaqList({
  faqs,
}: {
  faqs: { question: string; answer: string }[];
}) {
  return (
    <div className="flex flex-col gap-4">
      {faqs.map((faq) => (
        <details
          key={faq.question}
          className="group rounded-xl border border-border bg-bg-card shadow-xs"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl p-6 text-base font-semibold leading-6 text-text-primary hover:text-brand-primary [&::-webkit-details-marker]:hidden">
            {faq.question}
            <MaterialIcon
              name="arrow_forward"
              className="h-5 w-5 shrink-0 rotate-90 text-brand-primary transition-transform group-open:-rotate-90"
            />
          </summary>
          <p className="max-w-prose px-6 pb-6 text-pretty text-[15px] leading-6 text-text-secondary">
            {faq.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
