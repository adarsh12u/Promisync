import Image from "next/image";
import type { CoverColour } from "@/content/kissa-occasions";

type Photo = { src: string; alt: string };

/**
 * Two open pages of the book, shown side by side. "wide" and "opening" use one
 * photo and "gallery" uses three.
 */
export function BookSpread({
  variant,
  photos,
  colour,
  title,
  caption,
  sizes = "(min-width: 1024px) 540px, 100vw",
}: {
  variant: "wide" | "opening" | "gallery";
  photos: Photo[];
  colour: CoverColour;
  title?: string;
  caption?: string;
  sizes?: string;
}) {
  const image = (photo: Photo) => (
    <Image
      key={photo.src}
      src={photo.src}
      alt={photo.alt}
      fill
      sizes={sizes}
      className="object-cover"
    />
  );

  return (
    <div className="@container relative grid aspect-[8/5] w-full grid-cols-2 overflow-hidden rounded-sm bg-[#fdfbf6] text-[#33291d] shadow-[0_1px_2px_rgb(0_0_0/0.2),0_14px_28px_-10px_rgb(0_0_0/0.4)]">
      {variant === "wide" && (
        <div className="relative col-span-2">
          {image(photos[0])}
          {caption && (
            <p className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/70 to-transparent px-[4cqw] pb-[3cqw] pt-[9cqw] text-left text-[2.5cqw] leading-[1.4] text-white">
              {caption}
            </p>
          )}
        </div>
      )}
      {variant === "opening" && (
        <>
          <div className="relative">{image(photos[0])}</div>
          <div className="flex flex-col items-center justify-center gap-[2.5cqw] px-[5cqw] text-center">
            <span
              aria-hidden="true"
              className="h-[0.6cqw] w-[8cqw]"
              style={{ backgroundColor: colour.paper }}
            />
            <p className="text-balance font-[Georgia,'Noto_Serif',serif] text-[5cqw] leading-[1.15] wrap-anywhere">
              {title}
            </p>
            <p className="text-balance text-[2.3cqw] leading-[1.5]">{caption}</p>
          </div>
        </>
      )}
      {variant === "gallery" && (
        <>
          <div className="grid grid-rows-2 gap-[1.5cqw] p-[3cqw]">
            <div className="relative">{image(photos[0])}</div>
            <div className="relative">{image(photos[1])}</div>
          </div>
          <div className="p-[6cqw]" style={{ backgroundColor: colour.paper }}>
            <div className="relative h-full border-[1cqw] border-[#fdfbf6]">
              {image(photos[2])}
            </div>
          </div>
        </>
      )}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-1/2 w-[9cqw] -translate-x-1/2 bg-linear-to-r from-transparent via-black/25 to-transparent"
      />
    </div>
  );
}
