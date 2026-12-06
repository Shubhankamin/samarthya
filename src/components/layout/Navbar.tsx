"use client";

import { useCallback, useState } from "react";
import { motion } from "framer-motion";
import { Logo } from "@/components/brand/Logo";
import { Container } from "@/components/ui/Container";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useScrollState } from "@/hooks/useScrollState";
import { cn } from "@/lib/cn";
import { ease } from "@/lib/motion";
import { navigation } from "@/lib/site";
import { MobileMenu } from "./MobileMenu";

const sectionIds = navigation.map((item) => item.href.slice(1));

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrolled, hidden } = useScrollState();
  const active = useActiveSection(sectionIds);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-[transform,background-color,border-color] duration-(--duration-slow) ease-out-expo",
        scrolled && !menuOpen
          ? "border-line bg-forest-950/80 backdrop-blur-md"
          : "border-transparent bg-transparent",
        hidden && !menuOpen && "-translate-y-full",
      )}
    >
      <Container className="flex h-20 items-center justify-between md:h-24">
        <a
          href="#home"
          onClick={closeMenu}
          className="relative z-10"
          aria-label="Samarthya — back to top"
        >
          <Logo />
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navigation.map((item) => {
              const isActive = active === item.href.slice(1);
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "relative block px-4 py-3 text-small font-medium tracking-[0.08em] transition-colors duration-(--duration-base)",
                      isActive
                        ? "text-ivory-100"
                        : "text-ink-muted hover:text-ivory-100",
                    )}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-indicator"
                        aria-hidden
                        className="absolute inset-x-4 bottom-1.5 h-px bg-gold-400"
                        transition={{ duration: 0.6, ease: ease.bezier.outExpo }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="relative z-10 -mr-3 flex h-12 items-center gap-3 px-3 text-small font-medium tracking-[0.16em] uppercase lg:hidden"
        >
          <span className="w-12 text-right">{menuOpen ? "Close" : "Menu"}</span>
          <span aria-hidden className="relative block h-3 w-7">
            <span
              className={cn(
                "absolute left-0 h-px w-full bg-current transition-transform duration-(--duration-base) ease-out-expo",
                menuOpen ? "top-1.5 rotate-45" : "top-0",
              )}
            />
            <span
              className={cn(
                "absolute left-0 h-px bg-gold-400 transition-all duration-(--duration-base) ease-out-expo",
                menuOpen ? "top-1.5 w-full -rotate-45 bg-current" : "top-3 w-4",
              )}
            />
          </span>
        </button>
      </Container>

      <MobileMenu open={menuOpen} onClose={closeMenu} active={active} />
    </header>
  );
}
