"use client";

import { useRef, useState } from "react";
import { coverColours, type Design } from "@/content/kissa-occasions";
import { BookCover } from "@/components/products/book-cover";
import { BookDesigner } from "@/components/products/book-designer";

/** Grid of designs; choosing one opens it in the designer. */
export function DesignGallery({
  product,
  occasion,
  designs,
  formats,
}: {
  product: string;
  occasion: string;
  designs: Design[];
  formats: string[];
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<Design | null>(null);

  function open(design: Design) {
    setSelected(design);
    dialog.current?.showModal();
  }

  return (
    <>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:gap-x-8 lg:grid-cols-3">
        {designs.map((design) => (
          <li key={design.slug}>
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => open(design)}
              className="group flex h-full w-full cursor-pointer flex-col gap-4 rounded-xl text-left"
            >
              <span className="flex w-full justify-center rounded-xl border border-border bg-surface-variant px-5 py-6 transition-colors group-hover:border-brand-primary md:px-16 md:py-10">
                <BookCover
                  layout={design.layout}
                  colour={
                    coverColours.find(({ name }) => name === design.colour) ??
                    coverColours[0]
                  }
                  title={design.title}
                  subtitle={design.subtitle}
                  photo={design.photo}
                  sizes="(min-width: 1024px) 260px, 40vw"
                  className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-translate-y-1.5"
                />
              </span>
              <span className="flex flex-col gap-0.5">
                <span className="text-lg font-semibold leading-7 text-text-primary group-hover:text-brand-primary">
                  {design.name}
                </span>
                <span className="text-pretty text-[15px] leading-6 text-text-secondary">
                  {design.description}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-labelledby="designer-title"
        onClose={() => setSelected(null)}
        onClick={(event) => {
          // The dialog itself is only hit when the backdrop is clicked
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-5xl overflow-y-auto rounded-3xl border border-border bg-bg-card text-text-primary shadow-2xl outline-none! backdrop:bg-black/60"
      >
        {selected && (
          <>
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-border bg-bg-card px-6 py-3 md:px-8">
              <h2
                id="designer-title"
                className="text-xl font-semibold leading-7 tracking-[-0.15px]"
              >
                {selected.name}
              </h2>
              <button
                type="button"
                onClick={() => dialog.current?.close()}
                className="-mr-2 cursor-pointer rounded-md px-3 py-1.5 text-sm font-semibold text-text-secondary hover:bg-surface-hover hover:text-text-primary"
              >
                Close
              </button>
            </div>
            <BookDesigner
              key={selected.slug}
              id="design"
              product={product}
              occasion={occasion}
              design={selected}
              samplePhotos={designs.map(({ photo }) => photo)}
              formats={formats}
            />
          </>
        )}
      </dialog>
    </>
  );
}
