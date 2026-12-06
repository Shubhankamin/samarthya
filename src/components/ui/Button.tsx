import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "outline" | "link";

type BaseProps = {
  variant?: Variant;
  /** Show the trailing arrow (animates on hover). */
  arrow?: boolean;
  children: ReactNode;
  className?: string;
};

type AsLink = BaseProps &
  Omit<ComponentPropsWithoutRef<"a">, keyof BaseProps> & { href: string };
type AsButton = BaseProps &
  Omit<ComponentPropsWithoutRef<"button">, keyof BaseProps> & { href?: never };

export type ButtonProps = AsLink | AsButton;

const base =
  "group/btn relative inline-flex shrink-0 items-center justify-center gap-3 whitespace-nowrap font-sans text-small font-semibold uppercase tracking-[0.16em] transition-colors duration-(--duration-base) ease-out-quart disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  // Solid champagne gold — reserve for the single primary action per view.
  primary:
    "h-14 px-8 bg-gold-400 text-forest-950 hover:bg-gold-300",
  // Gold hairline — secondary actions.
  outline:
    "h-14 px-8 border border-line-gold text-ivory-100 hover:border-gold-400 hover:text-gold-300",
  // Text link with an underline that draws in from the left.
  link: "h-auto px-0 text-ivory-100 hover:text-gold-300 after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-current after:transition-transform after:duration-(--duration-base) after:ease-out-quart hover:after:origin-left hover:after:scale-x-100",
};

function Arrow() {
  return (
    <span aria-hidden className="relative block size-4 overflow-hidden">
      <ArrowUpRight
        strokeWidth={1.5}
        className="absolute inset-0 size-4 transition-transform duration-(--duration-base) ease-out-expo group-hover/btn:translate-x-full group-hover/btn:-translate-y-full"
      />
      <ArrowUpRight
        strokeWidth={1.5}
        className="absolute inset-0 size-4 -translate-x-full translate-y-full transition-transform duration-(--duration-base) ease-out-expo group-hover/btn:translate-x-0 group-hover/btn:translate-y-0"
      />
    </span>
  );
}

/**
 * Brand button. Renders an <a> when `href` is given, otherwise a <button>.
 * Server Component — interactive enhancements (magnetic hover) are layered on
 * separately in the motion phase.
 */
export function Button(props: ButtonProps) {
  const { variant = "primary", arrow = false, children, className, ...rest } =
    props;
  const classes = cn(base, variants[variant], className);
  const content = (
    <>
      <span>{children}</span>
      {arrow && <Arrow />}
    </>
  );

  if (typeof rest.href === "string") {
    return (
      <a className={classes} {...(rest as ComponentPropsWithoutRef<"a">)}>
        {content}
      </a>
    );
  }

  const { type = "button", ...buttonRest } =
    rest as ComponentPropsWithoutRef<"button">;
  return (
    <button type={type} className={classes} {...buttonRest}>
      {content}
    </button>
  );
}
