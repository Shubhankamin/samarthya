import { cn } from "@/lib/cn";

type LogoProps = {
  className?: string;
};

/**
 * PLACEHOLDER WORDMARK.
 *
 * The client's official Samarthya logo (layered champagne-gold ribbon mark)
 * has not yet been added to the project. Once supplied, place it at
 * /public/logo/ (SVG preferred) and render it here with next/image —
 * do not redraw or approximate the mark.
 */
export function Logo({ className }: LogoProps) {
  return (
    <span
      className={cn(
        "inline-flex flex-col leading-none text-ivory-100",
        className,
      )}
    >
      <span className="font-serif text-[1.375rem] font-medium tracking-[0.28em] uppercase md:text-2xl">
        Samarthya
      </span>
    </span>
  );
}
