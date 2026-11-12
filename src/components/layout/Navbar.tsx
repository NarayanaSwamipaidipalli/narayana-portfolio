"use client";

import { Menu, X } from "lucide-react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { useCallback, useEffect, useRef, useState } from "react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { navItems, site } from "@/content/site";
import { useActiveSection } from "@/hooks/useActiveSection";
import { iconButtonClass } from "@/lib/button";
import { cn } from "@/lib/cn";
import { duration, ease } from "@/lib/motion";
import { ThemeToggle } from "./ThemeToggle";

const NAV_IDS = navItems.map((item) => item.id);
// The résumé block has no nav entry; keep "Education" lit while it is on screen.
const NAV_ALIASES = { resume: "education" } as const;

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function Navbar() {
  const active = useActiveSection(NAV_IDS, NAV_ALIASES);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  const closeMenu = useCallback((returnFocus = false) => {
    setOpen(false);
    if (returnFocus) toggleRef.current?.focus();
  }, []);

  // Solid backdrop once the page moves under the bar.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // While the mobile menu is open: lock page scroll, trap focus, close on Escape
  // and when the viewport grows to the desktop layout.
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => firstLinkRef.current?.focus(), 60);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu(true);
        return;
      }
      if (event.key !== "Tab" || !headerRef.current) return;
      const focusable = Array.from(headerRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (el) => el.offsetParent !== null,
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const desktop = window.matchMedia("(min-width: 48rem)");
    const onBreakpoint = (event: MediaQueryListEvent) => {
      if (event.matches) closeMenu();
    };

    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onBreakpoint);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onBreakpoint);
    };
  }, [open, closeMenu]);

  return (
    <header ref={headerRef} className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "border-b transition-[background-color,border-color] duration-300",
          scrolled || open
            ? "border-line bg-bg/75 backdrop-blur-xl backdrop-saturate-150"
            : "border-transparent bg-transparent",
        )}
      >
        <nav aria-label="Primary" className="container-page flex h-16 items-center justify-between gap-4">
          <a
            href="#home"
            onClick={() => closeMenu()}
            className="group flex min-h-11 items-center gap-3 rounded-full pr-2"
          >
            <span
              aria-hidden="true"
              className="grid size-9 place-items-center rounded-xl bg-[linear-gradient(135deg,#2563eb,#7c3aed)] font-mono text-[0.8125rem] font-semibold tracking-tight text-white"
            >
              {site.initials}
            </span>
            <span className="font-display text-[0.95rem] font-semibold tracking-tight whitespace-nowrap text-fg">
              {site.shortName}
            </span>
            <span className="sr-only">, back to top</span>
          </a>

          <ul className="hidden items-center md:flex">
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "relative inline-flex min-h-11 items-center rounded-full px-3.5 text-sm font-medium transition-colors duration-200 lg:px-4",
                      isActive ? "text-fg" : "text-fg-muted hover:text-fg",
                    )}
                  >
                    {isActive && (
                      <m.span
                        layoutId="nav-active"
                        aria-hidden="true"
                        className="absolute inset-x-0 inset-y-1.5 rounded-full border border-line bg-surface-2"
                        transition={{ type: "spring", stiffness: 420, damping: 36 }}
                      />
                    )}
                    <span className="relative">{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-1">
            <a
              href={site.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(iconButtonClass, "max-lg:hidden")}
              aria-label="GitHub profile (opens in a new tab)"
            >
              <GitHubIcon className="size-5" />
            </a>
            <ThemeToggle />
            <button
              ref={toggleRef}
              type="button"
              className={cn(iconButtonClass, "md:hidden")}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <m.div
              key="scrim"
              aria-hidden="true"
              className="fixed inset-0 top-16 -z-10 bg-black/60 md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: duration.fast } }}
              transition={{ duration: duration.base }}
              onClick={() => closeMenu()}
            />
            <m.div
              key="panel"
              id="mobile-menu"
              className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-line bg-bg/95 backdrop-blur-xl md:hidden"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              // Exit faster than enter so dismissal feels immediate.
              exit={{ opacity: 0, y: -8, transition: { duration: duration.fast, ease: ease.inOut } }}
              transition={{ duration: duration.base, ease: ease.out }}
            >
              <ul className="container-page flex flex-col py-3">
                {navItems.map((item, index) => {
                  const isActive = active === item.id;
                  return (
                    <m.li
                      key={item.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: duration.base, delay: 0.04 + index * 0.035, ease: ease.out }}
                    >
                      <a
                        ref={index === 0 ? firstLinkRef : undefined}
                        href={`#${item.id}`}
                        aria-current={isActive ? "location" : undefined}
                        onClick={() => closeMenu()}
                        className={cn(
                          "flex min-h-14 items-center justify-between rounded-2xl px-4 font-display text-xl font-medium transition-colors duration-200",
                          isActive ? "bg-surface-2 text-fg" : "text-fg-soft hover:bg-surface-2 hover:text-fg",
                        )}
                      >
                        {item.label}
                        <span aria-hidden="true" className="font-mono text-xs text-fg-muted">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </a>
                    </m.li>
                  );
                })}
              </ul>
              <div className="container-page flex items-center gap-2 border-t border-line py-4">
                <a
                  href={site.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={iconButtonClass}
                  aria-label="GitHub profile (opens in a new tab)"
                >
                  <GitHubIcon className="size-5" />
                </a>
                <a
                  href={site.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={iconButtonClass}
                  aria-label="LinkedIn profile (opens in a new tab)"
                >
                  <LinkedInIcon className="size-5" />
                </a>
                <a href={`mailto:${site.email}`} className="ml-auto truncate px-2 font-mono text-sm text-fg-muted hover:text-fg">
                  {site.email}
                </a>
              </div>
            </m.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
