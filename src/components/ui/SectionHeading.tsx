import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type SectionHeadingProps = {
  /** Two-digit section index, e.g. "02". */
  index?: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  as?: "h1" | "h2" | "h3";
  align?: "start" | "center";
  id?: string;
  className?: string;
};

/**
 * Editorial section heading: numbered eyebrow, serif title, optional lead.
 * Pass `id` and reference it with aria-labelledby on the parent <section>.
 */
export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  as: Heading = "h2",
  align = "start",
  id,
  className,
}: SectionHeadingProps) {
  return (
    <header
      className={cn(
        "flex flex-col gap-6 md:gap-8",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      <p className="eyebrow flex items-center gap-4 text-gold-400">
        {index && (
          <>
            <span className="tabular-nums">{index}</span>
            <span aria-hidden className="h-px w-10 bg-line-gold" />
          </>
        )}
        <span>{eyebrow}</span>
      </p>
      <Heading
        id={id}
        className={cn(
          "max-w-[16ch] text-ink",
          Heading === "h1" ? "text-h1" : Heading === "h2" ? "text-h2" : "text-h3",
        )}
      >
        {title}
      </Heading>
      {description && (
        <p className="max-w-copy text-lead text-ink-muted">{description}</p>
      )}
    </header>
  );
}
