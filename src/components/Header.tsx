"use client";

import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";

const LINKS = [
  { href: "#services", label: "Services" },
  { href: "#gallery", label: "Gallery" },
  { href: "#about", label: "About" },
  { href: "#testimonials", label: "Stories" },
  { href: "#booking", label: "Booking" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-[500ms] ease-soft ${
        scrolled
          ? "bg-surface/90 backdrop-blur-md shadow-[0_8px_24px_-16px_rgba(74,59,53,0.35)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-8">
        <a
          href="#home"
          className="font-display text-xl font-semibold tracking-tight text-ink"
        >
          Bloom <span className="text-terracotta">&amp;</span> Blush
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link font-sans text-sm font-medium text-ink-soft transition-colors duration-[350ms] ease-soft hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
          <a
            href="#booking"
            className="rounded-full bg-terracotta px-5 py-2.5 text-sm font-medium text-cream shadow-[0_6px_18px_-6px_rgba(216,148,120,0.6)] transition-all duration-[350ms] ease-soft hover:-translate-y-0.5 hover:bg-[#c37f60] hover:shadow-[0_10px_24px_-8px_rgba(216,148,120,0.7)] dark:shadow-[0_6px_20px_-4px_rgba(226,166,132,0.55)] dark:hover:shadow-[0_10px_28px_-6px_rgba(226,166,132,0.7)]"
          >
            Book Now
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-9 w-9 flex-col items-center justify-center gap-1.5"
          >
            <span
              className={`h-[1.5px] w-6 bg-ink transition-transform duration-[350ms] ease-soft ${
                open ? "translate-y-[7px] rotate-45" : ""
              }`}
            />
            <span
              className={`h-[1.5px] w-6 bg-ink transition-opacity duration-[350ms] ease-soft ${
                open ? "opacity-0" : ""
              }`}
            />
            <span
              className={`h-[1.5px] w-6 bg-ink transition-transform duration-[350ms] ease-soft ${
                open ? "-translate-y-[7px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </div>

      <nav
        className={`grid overflow-hidden bg-surface/95 backdrop-blur-md transition-[grid-template-rows] duration-[400ms] ease-soft md:hidden ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="flex flex-col gap-1 overflow-hidden px-6 pb-4">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="py-2.5 font-sans text-sm font-medium text-ink-soft"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#booking"
            onClick={() => setOpen(false)}
            className="mt-2 rounded-full bg-terracotta px-5 py-2.5 text-center text-sm font-medium text-cream"
          >
            Book Now
          </a>
        </div>
      </nav>
    </header>
  );
}
