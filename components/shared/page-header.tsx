import { Container } from "@/components/ui/section";
import { cn } from "@/lib/utils";

export function PageHeader({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <section className="border-b border-border bg-bg-secondary py-12 md:py-20">
      <Container>
        <h1 className="animate-rise max-w-3xl text-balance text-[32px] font-bold leading-[38px] tracking-[-0.75px] text-text-primary md:text-[56px] md:leading-[62px] md:tracking-[-1.5px]">
          {title}
        </h1>
        {description && (
          <p className="animate-rise mt-4 [animation-delay:100ms] max-w-2xl text-lg leading-7 text-text-secondary">
            {description}
          </p>
        )}
      </Container>
    </section>
  );
}

export function Prose({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "prose max-w-none prose-headings:text-text-primary prose-p:text-text-secondary prose-a:text-brand-primary prose-strong:text-text-primary prose-li:text-text-secondary",
        className
      )}
    >
      {children}
    </div>
  );
}
