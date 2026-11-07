"use client";

import Image from "next/image";
import { useState } from "react";
import { navLinks } from "@/content/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header
      className="sticky top-0 z-30 border-b border-line bg-night/85 backdrop-blur-md"
      onKeyDown={(event) => {
        if (event.key === "Escape") close();
      }}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <a href="#top" onClick={close} className="flex items-center gap-2.5">
          <Image src="/zenz-mark.png" alt="" width={42} height={28} className="h-7 w-auto" />
          <span className="display text-base tracking-tight">Zenz World</span>
        </a>

        <div className="flex items-center gap-3 text-sm lg:gap-7">
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-7">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-muted transition-colors hover:text-ink">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a
            href="#contact"
            onClick={close}
            className="rounded-full bg-ink px-4 py-2 font-semibold text-night transition-colors hover:bg-cyan"
          >
            Contact
          </a>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
            className="flex size-10 items-center justify-center rounded-full border border-line lg:hidden"
          >
            <svg viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden>
              {open ? (
                <path d="M5 5l10 10M15 5L5 15" />
              ) : (
                <path d="M3 6.5h14M3 13.5h14" />
              )}
            </svg>
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!open}
        className="border-t border-line bg-night px-5 pb-4 sm:px-8 lg:hidden"
      >
        <ul>
          {navLinks.map((link) => (
            <li key={link.href} className="border-b border-line last:border-b-0">
              <a href={link.href} onClick={close} className="display block py-4 text-xl">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
