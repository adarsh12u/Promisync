import { cn } from "@/lib/utils";

export function FilterToggle<Id extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly { id: Id; label: string }[];
  value: Id;
  onChange: (id: Id) => void;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex flex-wrap gap-1 self-start rounded-md border border-border bg-bg-muted p-1 lg:shrink-0 lg:flex-nowrap"
    >
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          aria-pressed={value === option.id}
          onClick={() => onChange(option.id)}
          className={cn(
            "cursor-pointer whitespace-nowrap rounded-sm px-4 py-2 text-sm font-semibold tracking-[0.1px] transition-colors",
            value === option.id
              ? "bg-brand-primary text-on-brand"
              : "text-text-secondary hover:text-text-primary"
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
