"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/cn";
import { ease } from "@/lib/motion";
import { navigation, site } from "@/lib/site";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
  active: string;
};

/**
 * Full-screen mobile navigation. Curtain wipe from the top, staggered serif
 * links. While open: page content is inert, scroll is locked, Escape closes,
 * focus moves into the menu and returns to the toggle on close.
 */
export function MobileMenu({ open, onClose, active }: MobileMenuProps) {
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const toggle = document.querySelector<HTMLElement>(
      '[aria-controls="mobile-menu"]',
    );
    const page = [document.getElementById("main"), document.querySelector("footer")];
    const root = document.documentElement;

    root.style.overflow = "hidden";
    page.forEach((el) => el?.setAttribute("inert", ""));
    // Wait a frame so the element exists before focusing.
    const raf = requestAnimationFrame(() => firstLinkRef.current?.focus());

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const onResize = () => {
      if (window.matchMedia("(min-width: 64rem)").matches) onClose();
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      root.style.overflow = "";
      page.forEach((el) => el?.removeAttribute("inert"));
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      toggle?.focus({ preventScroll: true });
    };
  }, [open, onClose]);

  const curtain = reduceMotion
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : {
        initial: { clipPath: "inset(0 0 100% 0)" },
        animate: { clipPath: "inset(0 0 0% 0)" },
        exit: { clipPath: "inset(0 0 100% 0)" },
      };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          {...curtain}
          transition={{ duration: 0.8, ease: ease.bezier.inOutCine }}
          className="fixed inset-0 flex flex-col bg-forest-950 lg:hidden"
        >
          <div aria-hidden className="grain absolute inset-0" />
          <div
            aria-hidden
            className="absolute -right-1/3 -bottom-1/4 size-[120vw] rounded-full bg-[radial-gradient(closest-side,rgb(198_164_119/0.12),transparent)]"
          />

          <nav
            aria-label="Mobile"
            className="relative flex flex-1 flex-col justify-center px-gutter pt-24"
          >
            <ul className="flex flex-col">
              {navigation.map((item, i) => {
                const isActive = active === item.href.slice(1);
                return (
                  <li key={item.href} className="overflow-hidden border-b border-line">
                    <motion.a
                      ref={i === 0 ? firstLinkRef : undefined}
                      href={item.href}
                      onClick={onClose}
                      aria-current={isActive ? "location" : undefined}
                      initial={reduceMotion ? false : { y: "110%" }}
                      animate={{ y: 0 }}
                      exit={reduceMotion ? undefined : { y: "-110%", transition: { duration: 0.4, ease: ease.bezier.inOutCine } }}
                      transition={{ duration: 0.9, delay: 0.25 + i * 0.06, ease: ease.bezier.outExpo }}
                      className={cn(
                        "flex items-baseline justify-between py-4 font-serif text-[clamp(2.25rem,9vw,3.5rem)] leading-tight transition-colors",
                        isActive ? "text-gold-300" : "text-ivory-100 active:text-gold-300",
                      )}
                    >
                      <span>{item.label}</span>
                      <span className="font-sans text-eyebrow tracking-[0.2em] text-ink-subtle tabular-nums">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </motion.a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { delay: 0.7, duration: 0.6 } }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            className="eyebrow relative px-gutter pb-10 text-gold-400"
          >
            {site.tagline.join(" · ")}
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
