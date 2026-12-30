import Image from "next/image";
import type { Product } from "@/content/products";
import { Button } from "@/components/ui/button";

/** Wide card that introduces one product and links to its page. */
export function ProductFeature({
  product,
  preload = false,
}: {
  product: Product;
  preload?: boolean;
}) {
  return (
    <article className="group grid overflow-hidden rounded-3xl border border-border bg-bg-card shadow-xs lg:grid-cols-2">
      <div className="overflow-hidden">
        <Image
          src={product.image.src}
          alt={product.image.alt}
          width={1200}
          height={825}
          preload={preload}
          sizes="(min-width: 1240px) 596px, (min-width: 1024px) 50vw, 100vw"
          className="aspect-[16/11] h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105"
        />
      </div>
      <div className="flex flex-col items-start justify-center gap-4 p-6 md:p-10">
        <p className="text-sm font-semibold text-brand-secondary">
          {product.category}
        </p>
        <h3 className="text-[32px] font-bold leading-[38px] tracking-[-0.75px] text-text-primary md:text-[44px] md:leading-[50px]">
          {product.name}
        </h3>
        <p className="max-w-prose text-pretty text-lg leading-7 text-text-secondary">
          {product.shortDescription}
        </p>
        <ul className="flex flex-wrap gap-2">
          {product.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-border bg-bg-secondary px-4 py-1.5 text-sm text-text-secondary"
            >
              {tag}
            </li>
          ))}
        </ul>
        <Button href={`/products/${product.slug}`} className="mt-2">
          Discover {product.name}
        </Button>
      </div>
    </article>
  );
}
