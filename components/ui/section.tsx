import { cn } from "@/lib/utils";

export function Container({
  className,
  children,
  as: Component = "div",
}: {
  className?: string;
  children: React.ReactNode;
  as?: "div" | "section" | "article" | "main";
}) {
  return (
    <Component
      className={cn(
        "mx-auto w-full max-w-[1240px] px-4 md:px-6",
        className
      )}
    >
      {children}
    </Component>
  );
}

type SectionTone = "default" | "light" | "muted" | "dark";

const toneClass: Record<SectionTone, string> = {
  default: "",
  light: "section-light",
  muted: "section-muted",
  dark: "section-dark",
};

export function Section({
  className,
  children,
  id,
  tone = "default",
  grid = false,
}: {
  className?: string;
  children: React.ReactNode;
  id?: string;
  tone?: SectionTone;
  grid?: boolean;
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative overflow-hidden py-16 md:py-24",
        toneClass[tone],
        className
      )}
    >
      {grid && (
        <div
          className={cn(
            "pointer-events-none absolute inset-0 opacity-60",
            tone === "dark" ? "bg-grid-dark" : "bg-grid"
          )}
          aria-hidden="true"
        />
      )}
      <div className="relative">{children}</div>
    </section>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mb-8 md:mb-10",
        align === "center" && "mx-auto max-w-3xl text-center",
        align === "left" && "max-w-3xl",
        className
      )}
    >
      {eyebrow && (
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-brand-primary">
          {eyebrow}
        </p>
      )}
      <h2 className="text-[28px] font-semibold leading-[34px] tracking-[-0.5px] text-text-primary md:text-[40px] md:leading-[46px] md:tracking-[-1px]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-text-secondary md:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
