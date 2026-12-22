import Link from "next/link";
import type { Offering } from "@/content/offerings";
import { MaterialIcon } from "@/components/shared/material-icon";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function OfferingCard({
  item,
  action,
}: {
  item: Offering;
  action: "primary" | "tonal" | "link";
}) {
  const accent =
    item.accent === "secondary" ? "text-brand-secondary" : "text-brand-primary";
  return (
    <article className="group flex h-full flex-col justify-between gap-6 rounded-xl border border-border bg-bg-card p-6 shadow-xs transition duration-300 hover:border-brand-primary hover:shadow-md motion-safe:hover:-translate-y-1">
      <div className="flex flex-col gap-4">
        <header className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h3 className="text-xl font-semibold leading-7 tracking-[-0.15px] text-text-primary">
              {item.title}
            </h3>
            <p
              className={cn(
                "font-mono text-[13px] font-bold leading-[18px] tracking-[0.25px] tabular-nums",
                accent
              )}
            >
              {item.metric}
            </p>
          </div>
          <MaterialIcon
            name={item.icon}
            className={cn(
              "h-6 w-6 shrink-0 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-125",
              accent
            )}
          />
        </header>
        <p className="text-pretty text-[15px] leading-6 text-text-secondary">
          {item.description}
        </p>
      </div>
      <footer className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-t border-border pt-4">
        <span className="text-xs font-semibold tracking-[0.25px] text-text-secondary">
          {item.meta}
        </span>
        {action === "link" ? (
          <Link
            href="/contact"
            aria-label={`${item.cta}: ${item.title}`}
            className="text-sm font-semibold tracking-[0.1px] text-brand-primary hover:underline"
          >
            {item.cta}
          </Link>
        ) : (
          <Button href="/contact" size="sm" variant={action}>
            {item.cta}
          </Button>
        )}
      </footer>
    </article>
  );
}
