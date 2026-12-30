"use client";

import { useState } from "react";
import type { Album } from "@/content/kissa-albums";
import { coverColours } from "@/content/kissa-occasions";
import { cn } from "@/lib/utils";
import { BookCover } from "@/components/products/book-cover";
import { BookSpread } from "@/components/products/book-spread";
import { Button } from "@/components/ui/button";

/** A finished sample book that visitors can page through. */
export function AlbumViewer({ album }: { album: Album }) {
  const [page, setPage] = useState(0);
  const count = album.spreads.length + 1;
  const colour =
    coverColours.find(({ name }) => name === album.colour) ?? coverColours[0];
  const pageName = (index: number) =>
    index === 0 ? "Cover" : `Pages ${index * 2 - 1}–${index * 2}`;

  const renderPage = (index: number, sizes: string) =>
    index === 0 ? (
      <div className="flex aspect-[8/5] w-full justify-center">
        <BookCover
          layout={album.layout}
          colour={colour}
          title={album.title}
          subtitle={album.subtitle}
          photo={album.cover}
          sizes={sizes}
          className="w-1/2"
        />
      </div>
    ) : (
      <BookSpread
        {...album.spreads[index - 1]}
        colour={colour}
        sizes={sizes}
      />
    );

  return (
    <div className="overflow-hidden rounded-3xl border border-border bg-bg-card shadow-xs">
      <div className="bg-surface-variant px-4 py-6 md:px-10 md:py-10">
        {/* Leaves room for the page buttons on short laptop screens */}
        <div className="mx-auto max-w-[50rem] lg:max-w-[min(50rem,calc((100dvh-16rem)*1.6))]">
          {renderPage(page, "(min-width: 900px) 800px, 100vw")}
        </div>
      </div>

      <div className="flex flex-col gap-5 p-4 md:p-6">
        <div className="flex items-center justify-between gap-4">
          <Button
            variant="secondary"
            disabled={page === 0}
            onClick={() => setPage(page - 1)}
            className="cursor-pointer"
          >
            Previous
          </Button>
          <p
            aria-live="polite"
            className="text-sm font-semibold text-text-secondary"
          >
            {pageName(page)}
          </p>
          <Button
            variant="secondary"
            disabled={page === count - 1}
            onClick={() => setPage(page + 1)}
            className="cursor-pointer"
          >
            Next
          </Button>
        </div>
        <ul className="grid grid-cols-3 gap-3 md:grid-cols-6">
          {Array.from({ length: count }, (_, index) => (
            <li key={index}>
              <button
                type="button"
                aria-label={`Show ${pageName(index).toLowerCase()}`}
                aria-current={index === page ? "true" : undefined}
                onClick={() => setPage(index)}
                className={cn(
                  "w-full cursor-pointer rounded-md border-2 bg-surface-variant p-2 transition-colors",
                  index === page
                    ? "border-brand-primary"
                    : "border-transparent hover:border-border"
                )}
              >
                {/* The label above already names the page */}
                <span aria-hidden="true" className="block">
                  {renderPage(index, "(min-width: 768px) 170px, 30vw")}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
