"use client";

import { useState } from "react";
import ThemeToggle from "@/components/ui/ThemeToggle";

type NavbarProps = {
  siteName: string;
  logoUrl: string | null;
  links: { href: string; label: string }[];
};

export default function Navbar({ siteName, logoUrl, links }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50 border-b border-line bg-paper px-5 sm:px-8"
      onKeyDown={(event) => {
        if (event.key === "Escape") setMenuOpen(false);
      }}
    >
      <nav aria-label="Main" className="mx-auto max-w-6xl">
        <div className="flex h-[72px] items-center justify-between gap-6">
          <a
            href="#home"
            className="flex items-center min-w-0 gap-3 text-lg font-bold"
            onClick={() => setMenuOpen(false)}
          >
            {logoUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={logoUrl}
                alt=""
                className="h-10 w-10 shrink-0 rounded-lg bg-night object-contain"
              />
            )}
            <span className="truncate">{siteName}</span>
          </a>

          <div className="ml-auto hidden items-center gap-5 md:flex lg:gap-7">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="py-2 font-medium text-muted transition-colors hover:text-teal"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="min-h-11 shrink-0 rounded-lg border border-line px-4 font-medium md:hidden"
            >
              {menuOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>

        <div id="mobile-menu" hidden={!menuOpen} className="pb-5 md:hidden">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block py-3 text-lg font-medium"
            >
              {link.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
