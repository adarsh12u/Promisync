import Image from "next/image";
import Link from "next/link";
import type { Industry } from "@/content/industries";
import { MaterialIcon } from "@/components/shared/material-icon";

export function IndustryCard({
  industry,
  headingLevel: Heading = "h3",
}: {
  industry: Industry;
  headingLevel?: "h2" | "h3";
}) {
  return (
    <Link
      href={`/industries/${industry.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-bg-card shadow-xs transition duration-300 hover:border-brand-primary hover:shadow-md motion-safe:hover:-translate-y-1"
    >
      <div className="overflow-hidden">
        <Image
          src={industry.image.src}
          alt=""
          width={1200}
          height={825}
          sizes="(min-width: 1240px) 384px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="aspect-[16/9] w-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-6">
        <Heading className="text-xl font-semibold leading-7 tracking-[-0.15px] text-text-primary">
          {industry.title}
        </Heading>
        <p className="text-pretty text-[15px] leading-6 text-text-secondary">
          {industry.shortDescription}
        </p>
        <span className="mt-auto flex items-center gap-2 pt-4 text-sm font-semibold text-brand-primary">
          Learn more
          <MaterialIcon
            name="arrow_forward"
            className="h-4 w-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
          />
        </span>
      </div>
    </Link>
  );
}
