import Image from "next/image";
import { cn } from "@/lib/cn";
import type { StockImage } from "@/lib/images";

type PhotoProps = {
  image: StockImage;
  /** Responsive `sizes` hint — keep accurate so Next serves the right width. */
  sizes: string;
  /** Aspect ratio utility, e.g. "aspect-[4/5]". Reserves space: no layout shift. */
  aspect?: string;
  className?: string;
  imgClassName?: string;
  /** Short caption under the frame. */
  caption?: string;
  /** Above-the-fold images only. */
  eager?: boolean;
};

/**
 * Framed editorial photo. A subtle forest-green grade keeps mixed-source
 * stock imagery coherent with the palette; hover gently scales the image.
 */
export function Photo({ image, sizes, aspect = "aspect-[4/5]", className, imgClassName, caption, eager }: PhotoProps) {
  return (
    <figure className={cn("group/photo flex flex-col gap-3", className)}>
      <div className={cn("relative overflow-hidden bg-forest-900", aspect)}>
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          loading={eager ? "eager" : "lazy"}
          className={cn(
            "object-cover transition-transform duration-[1.4s] ease-out-expo group-hover/photo:scale-[1.04]",
            imgClassName,
          )}
        />
        {/* Tonal grade toward the brand palette */}
        <div aria-hidden className="absolute inset-0 bg-forest-950/12" />
        <div aria-hidden className="absolute inset-0 ring-1 ring-line ring-inset" />
      </div>
      {caption && <figcaption className="text-small text-ink-subtle">{caption}</figcaption>}
    </figure>
  );
}
