import type { ReactNode } from "react";
import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/cn";

type PlaceholderProps = {
  label: string;
  aspect?: string;
  className?: string;
  children?: ReactNode;
};

/**
 * Clearly labelled slot for client-supplied media (e.g. the real Coco Husk
 * Chips product photo). Never filled with stand-in imagery that could be
 * mistaken for the client's product.
 */
export function Placeholder({ label, aspect = "aspect-[4/5]", className, children }: PlaceholderProps) {
  return (
    <div
      className={cn(
        "relative flex flex-col items-center justify-center gap-3 overflow-hidden border border-dashed border-line-gold bg-forest-900/60 p-6 text-center",
        aspect,
        className,
      )}
    >
      {children}
      <span className="relative flex items-center gap-2 text-small text-ink-muted">
        <ImageIcon aria-hidden strokeWidth={1.25} className="size-4 text-gold-400" />
        {label}
      </span>
    </div>
  );
}

/** Inline marker for content awaiting client confirmation. */
export function Pending({ children = "To be confirmed" }: { children?: ReactNode }) {
  return <span className="text-ink-subtle italic">{children}</span>;
}
