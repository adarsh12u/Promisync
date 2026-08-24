import { capabilities } from "@/content/home";
import { cn } from "@/lib/utils";

const HIGHLIGHTED = new Set([
  "Product Engineering",
  "AI & Automation",
  "Long-Term Technology Partner",
]);

function MarqueeSeparator() {
  return (
    <span
      className="mx-8 inline-flex shrink-0 items-center sm:mx-10 md:mx-12"
      aria-hidden="true"
    >
      <svg
        width="8"
        height="8"
        viewBox="0 0 10 10"
        fill="none"
        className="marquee-separator-icon text-brand-primary/60"
      >
        <path
          d="M5 0.5L9.5 5L5 9.5L0.5 5L5 0.5Z"
          stroke="currentColor"
          strokeWidth="1"
          fill="currentColor"
          fillOpacity="0.2"
        />
      </svg>
    </span>
  );
}

function CapabilityItem({ label }: { label: string }) {
  const highlighted = HIGHLIGHTED.has(label);

  return (
    <span
      className={cn(
        "shrink-0 whitespace-nowrap text-xs font-semibold uppercase tracking-[0.14em] md:text-[13px]",
        highlighted
          ? "bg-gradient-to-r from-brand-primary to-brand-secondary bg-clip-text text-transparent"
          : "text-[#A8B0BE]"
      )}
    >
      {label}
    </span>
  );
}

function CapabilitySequence({ id }: { id: string }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={id === "b" || undefined}>
      {capabilities.map((capability) => (
        <span key={`${id}-${capability}`} className="flex items-center">
          <CapabilityItem label={capability} />
          <MarqueeSeparator />
        </span>
      ))}
    </div>
  );
}

export function AnimatedCapabilityMarquee({ duration = 50 }: { duration?: number }) {
  return (
    <section
      className="section-dark relative overflow-hidden border-y border-white/8 py-4 md:py-5"
      aria-label="Capabilities"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-brand-primary/[0.03] via-transparent to-brand-secondary/[0.03]"
        aria-hidden="true"
      />

      <div className="capability-marquee-viewport relative overflow-hidden">
        <div
          className="capability-marquee-track flex w-max items-center"
          style={{ "--marquee-duration": `${duration}s` } as React.CSSProperties}
        >
          <CapabilitySequence id="a" />
          <CapabilitySequence id="b" />
        </div>

        <ul className="capability-marquee-static hidden flex-wrap items-center justify-center gap-x-8 gap-y-3 px-6">
          {capabilities.map((capability) => (
            <li key={capability} className="flex items-center gap-3">
              <CapabilityItem label={capability} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
