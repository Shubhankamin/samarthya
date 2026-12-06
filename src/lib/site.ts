/**
 * Central site configuration.
 *
 * Anything marked `PLACEHOLDER` has NOT been supplied by the client and must be
 * replaced with approved information before launch. Components should render
 * placeholders visibly (or hide the field) rather than invent values.
 */

export const PLACEHOLDER = null;

export const site = {
  name: "Samarthya",
  tagline: ["Materials", "Solutions", "Growth"] as const,
  description:
    "Samarthya transforms coconut-derived resources into valuable materials and solutions, beginning with Coco Husk Chips for horticultural growing media.",
  /** Production URL — set NEXT_PUBLIC_SITE_URL once the domain is known. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en_IN",
  copyrightYear: 2026,
} as const;

export type NavItem = { label: string; href: `#${string}` };

export const navigation: readonly NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Materials", href: "#materials" },
  { label: "Solutions", href: "#solutions" },
  { label: "Growth", href: "#growth" },
  { label: "Contact", href: "#contact" },
];

/** PLACEHOLDER — all contact details awaiting client confirmation. */
export const contact: {
  email: string | null;
  phone: string | null;
  address: string | null;
} = {
  email: PLACEHOLDER,
  phone: PLACEHOLDER,
  address: PLACEHOLDER,
};

/** PLACEHOLDER — add only accounts the client actually operates. */
export const socials: readonly { label: string; href: string }[] = [];
