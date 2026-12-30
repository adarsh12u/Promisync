import Image from "next/image";
import type { CoverColour, CoverLayout } from "@/content/kissa-occasions";
import { cn } from "@/lib/utils";

const serif = "font-[Georgia,'Noto_Serif',serif]";

/**
 * A printed book cover drawn in CSS. Text is sized in cqw, so it keeps the same
 * proportions at any width.
 */
export function BookCover({
  layout,
  colour,
  title,
  subtitle,
  photo,
  sizes,
  className,
}: {
  layout: CoverLayout;
  colour: CoverColour;
  title: string;
  subtitle: string;
  photo: { src: string; alt: string };
  sizes: string;
  className?: string;
}) {
  const { paper, ink } = colour;
  const image = (
    <Image
      src={photo.src}
      alt={photo.alt}
      fill
      sizes={sizes}
      className="object-cover"
    />
  );
  const words = (titleClass: string) => (
    <>
      <p className={cn("text-balance wrap-anywhere", titleClass)}>{title}</p>
      {subtitle && (
        <p className="mt-[2.5cqw] text-balance text-[4.4cqw] leading-[1.35] wrap-anywhere">
          {subtitle}
        </p>
      )}
    </>
  );

  return (
    <div
      className={cn(
        "@container relative aspect-[4/5] w-full overflow-hidden rounded-l-xs rounded-r-md shadow-[0_1px_2px_rgb(0_0_0/0.2),0_14px_28px_-10px_rgb(0_0_0/0.4)]",
        className
      )}
      style={{ backgroundColor: paper, color: ink }}
    >
      {layout === "fade" && (
        <>
          {image}
          <div
            className="absolute inset-x-0 bottom-0 px-[9cqw] pb-[9cqw] pt-[38cqw]"
            style={{
              backgroundImage: `linear-gradient(to top, ${paper} 45%, transparent)`,
            }}
          >
            {words(`${serif} text-[11.5cqw] leading-[1.08]`)}
          </div>
        </>
      )}

      {layout === "frame" && (
        <div className="flex h-full flex-col px-[9cqw] pt-[9cqw]">
          <div className="relative h-[84cqw] shrink-0">{image}</div>
          <div className="flex flex-1 flex-col items-center justify-center text-center">
            {words(`${serif} text-[8.4cqw] leading-[1.1]`)}
          </div>
        </div>
      )}

      {layout === "arch" && (
        <div className="flex h-full flex-col items-center px-[9cqw] pt-[11cqw]">
          <div className="relative h-[78cqw] w-[62cqw] shrink-0 overflow-hidden rounded-t-full">
            {image}
          </div>
          <div className="flex flex-1 flex-col items-center justify-center text-center">
            {words(`${serif} text-[9cqw] italic leading-[1.1]`)}
          </div>
        </div>
      )}

      {layout === "label" && (
        <>
          {image}
          <div
            className="absolute inset-x-[13cqw] bottom-[13cqw] p-[2cqw]"
            style={{ backgroundColor: paper }}
          >
            <div className="border border-current/50 px-[4cqw] py-[6cqw] text-center">
              {words(`${serif} text-[8.4cqw] leading-[1.12]`)}
            </div>
          </div>
        </>
      )}

      {layout === "band" && (
        <div className="flex h-full flex-col">
          <div className="relative h-[84cqw] shrink-0">{image}</div>
          <div className="flex flex-1 flex-col justify-center px-[9cqw]">
            {words(
              "font-heading text-[9.4cqw] font-bold leading-[1.05] tracking-[-0.02em]"
            )}
          </div>
        </div>
      )}

      {layout === "window" && (
        <div className="flex h-full flex-col justify-between p-[9cqw]">
          <div>
            {words(
              "font-heading text-[12cqw] font-bold leading-[1.02] tracking-[-0.03em]"
            )}
          </div>
          <div className="relative ml-auto h-[48cqw] w-[48cqw] shrink-0">
            {image}
          </div>
        </div>
      )}

      {/* The fold beside the spine */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-[7cqw] bg-linear-to-r from-black/25 via-white/15 via-55% to-black/15"
      />
    </div>
  );
}
