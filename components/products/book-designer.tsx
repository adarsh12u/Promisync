"use client";

import { useEffect, useRef, useState, type ChangeEvent } from "react";
import {
  coverColours,
  type Design,
} from "@/content/kissa-occasions";
import { enquiryHref } from "@/lib/enquiry";
import { cn } from "@/lib/utils";
import { BookCover } from "@/components/products/book-cover";
import { BookSpread } from "@/components/products/book-spread";
import { Button } from "@/components/ui/button";
import { FormField, Input, Select } from "@/components/ui/form";

const views = ["Cover", "Pages 1–2", "Pages 3–4"] as const;
const maxPhotos = 5;

const focusRing =
  "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand-primary";

/** Keeps only the files this browser can show, as links to the local copies. */
async function openPhotos(files: File[]) {
  const opened = await Promise.all(
    files.map(async (file) => {
      const src = URL.createObjectURL(file);
      const image = new window.Image();
      image.src = src;
      try {
        await image.decode();
        return src;
      } catch {
        URL.revokeObjectURL(src);
        return null;
      }
    })
  );
  return opened.filter((src) => src !== null);
}

/** Live preview of one design. Photos stay in the browser and are never uploaded. */
export function BookDesigner({
  id,
  product,
  occasion,
  design,
  samplePhotos,
  formats,
}: {
  /** Prefix for field ids, so two designers can share a page. */
  id: string;
  product: string;
  occasion: string;
  design: Design;
  samplePhotos: Design["photo"][];
  formats: string[];
}) {
  const [view, setView] = useState<(typeof views)[number]>("Cover");
  const [title, setTitle] = useState(design.title);
  const [subtitle, setSubtitle] = useState(design.subtitle);
  const [colourName, setColourName] = useState(design.colour);
  const [format, setFormat] = useState(formats[0]);
  const [ownPhotos, setOwnPhotos] = useState<string[]>([]);
  const [photoNote, setPhotoNote] = useState("");
  const openUrls = useRef<string[]>([]);

  useEffect(
    () => () => openUrls.current.forEach((src) => URL.revokeObjectURL(src)),
    []
  );

  async function handlePhotos(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget;
    const files = Array.from(input.files ?? []);
    if (!files.length) return;

    const chosen = files.slice(0, maxPhotos);
    const opened = await openPhotos(chosen);
    input.value = "";

    if (opened.length) {
      openUrls.current.forEach((src) => URL.revokeObjectURL(src));
      openUrls.current = opened;
      setOwnPhotos(opened);
    }
    setPhotoNote(
      opened.length < chosen.length
        ? "Some photos could not be opened here. JPG and PNG files work best."
        : files.length > maxPhotos
          ? `This preview uses your first ${maxPhotos} photos.`
          : ""
    );
  }

  const colour =
    coverColours.find(({ name }) => name === colourName) ?? coverColours[0];
  // Your photos come first; samples fill any places left over.
  const samples = [
    design.photo,
    ...samplePhotos.filter(({ src }) => src !== design.photo.src),
  ];
  const photos = samples.map((sample, index) =>
    ownPhotos[index]
      ? { src: ownPhotos[index], alt: `Your photo ${index + 1}` }
      : sample
  );
  const coverTitle = title.trim() || "Your title";

  return (
    <div className="grid lg:grid-cols-12">
      <div className="bg-surface-variant lg:col-span-7">
        {/* Stays in view, and shrinks on short screens, while the fields scroll */}
        <div className="flex flex-col items-center gap-6 p-6 md:p-8 lg:sticky lg:top-14">
        <div className="flex w-full items-center justify-center lg:min-h-[min(29rem,calc(100dvh-15rem))]">
          {view === "Cover" ? (
            <BookCover
              layout={design.layout}
              colour={colour}
              title={coverTitle}
              subtitle={subtitle.trim()}
              photo={photos[0]}
              sizes="340px"
              className="max-w-60 md:max-w-[min(21rem,calc((100dvh-15rem)*0.8))]"
            />
          ) : (
            <BookSpread
              variant={view === "Pages 1–2" ? "opening" : "gallery"}
              photos={photos.slice(view === "Pages 1–2" ? 1 : 2)}
              colour={colour}
              title={coverTitle}
              caption="Your words go here: a date, a place, or a line about the day."
            />
          )}
        </div>
        <fieldset className="flex rounded-md border border-border bg-bg-card p-1">
          <legend className="sr-only">Preview</legend>
          {views.map((name) => (
            <label
              key={name}
              className={cn(
                "relative cursor-pointer rounded-sm px-3.5 py-1.5 text-sm font-semibold text-text-secondary transition-colors hover:text-text-primary has-checked:bg-brand-primary has-checked:text-on-brand",
                focusRing
              )}
            >
              <input
                type="radio"
                name={`${id}-view`}
                checked={view === name}
                onChange={() => setView(name)}
                className="sr-only"
              />
              {name}
            </label>
          ))}
        </fieldset>
        </div>
      </div>

      <div className="flex flex-col gap-5 p-6 md:p-8 lg:col-span-5">
        <FormField label="Cover title" htmlFor={`${id}-title`}>
          <Input
            id={`${id}-title`}
            value={title}
            maxLength={28}
            onChange={(event) => setTitle(event.target.value)}
          />
        </FormField>
        <FormField label="Second line" htmlFor={`${id}-subtitle`}>
          <Input
            id={`${id}-subtitle`}
            value={subtitle}
            maxLength={36}
            placeholder="A date, a place, or a few words"
            onChange={(event) => setSubtitle(event.target.value)}
          />
        </FormField>

        <fieldset>
          <legend className="text-xs font-semibold tracking-[0.25px] text-text-primary">
            Cover colour: {colour.name}
          </legend>
          <div className="mt-2 flex flex-wrap gap-3">
            {coverColours.map(({ name, paper }) => (
              <label
                key={name}
                title={name}
                className={cn(
                  "relative h-9 w-9 cursor-pointer rounded-full border border-border has-checked:ring-2 has-checked:ring-brand-primary has-checked:ring-offset-2 has-checked:ring-offset-bg-card",
                  focusRing
                )}
                style={{ backgroundColor: paper }}
              >
                <input
                  type="radio"
                  name={`${id}-colour`}
                  aria-label={name}
                  checked={colourName === name}
                  onChange={() => setColourName(name)}
                  className="sr-only"
                />
              </label>
            ))}
          </div>
        </fieldset>

        <FormField label="Format" htmlFor={`${id}-format`}>
          <Select
            id={`${id}-format`}
            value={format}
            onChange={(event) => setFormat(event.target.value)}
          >
            {formats.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </Select>
        </FormField>

        <div className="flex flex-col gap-1.5">
          <label
            className={cn(
              "relative flex cursor-pointer items-center justify-center rounded-md border border-dashed border-brand-primary px-5 py-3 text-sm font-semibold text-brand-primary transition-colors hover:bg-surface-hover",
              focusRing
            )}
          >
            {ownPhotos.length ? "Change Photos" : "Try Your Own Photos"}
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handlePhotos}
              className="sr-only"
            />
          </label>
          <p className="text-[13px] leading-5 text-text-secondary">
            Up to {maxPhotos}, starting with the cover. They stay on your device
            and are not uploaded.
          </p>
          <p role="status" className="text-[13px] leading-5 text-brand-secondary">
            {photoNote}
          </p>
        </div>

        <div className="mt-auto flex flex-col gap-2 border-t border-border pt-5">
          <Button
            size="lg"
            href={enquiryHref(product, {
              occasion,
              design: design.name,
              format,
              colour: colour.name,
              title,
              subtitle,
            })}
          >
            Request This Design
          </Button>
          <p className="text-[13px] leading-5 text-text-secondary">
            Opens our booking form with these choices filled in. We agree the
            final layout and price with you before anything is printed.
          </p>
        </div>
      </div>
    </div>
  );
}
