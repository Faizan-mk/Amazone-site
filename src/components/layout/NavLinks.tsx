"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { mainNav } from "@/lib/site";
import { ThemeToggle } from "./ThemeToggle";

/**
 * Main navigation: Home / Articles / About / Contact.
 * PC/tablet (768px+): wide pill centered in the navbar, no hamburger.
 * Mobile (<768px): hamburger icon that
 * opens the nav menu, like most sites.
 */
export function NavLinks() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      {/* Mobile: hamburger */}
      <div className="relative flex w-full justify-end md:hidden">
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="grid size-11 shrink-0 place-items-center rounded-full bg-green text-white shadow-soft transition hover:bg-green-2 focus-visible:outline-3 focus-visible:outline-gold"
        >
          {open ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
        {open && (
          <nav
            aria-label="Main"
            className="absolute top-[calc(100%+14px)] right-0 z-[100] w-[calc(100vw-24px)] max-w-sm origin-top overflow-hidden rounded-3xl border border-line bg-[#faf6ee] p-2 shadow-[0_24px_50px_-20px_rgb(0_0_0/0.35)]"
          >
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={`block rounded-2xl px-5 py-3.5 text-[15px] font-bold transition-colors ${
                  isActive(item.href)
                    ? "bg-green text-white"
                    : "text-[#14532d] hover:bg-green-soft"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-1 flex items-center justify-between rounded-2xl border-t border-line px-5 py-3">
              <span className="text-[15px] font-bold text-[#14532d]">Day / Night</span>
              <ThemeToggle />
            </div>
          </nav>
        )}
      </div>

      {/* PC: centered wide pill */}
      <nav
        aria-label="Main"
        className="mx-auto hidden w-full max-w-[460px] items-center justify-between gap-1 overflow-hidden rounded-full bg-green p-1.5 text-center shadow-soft md:flex lg:max-w-[620px] lg:p-2"
      >
        {mainNav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive(item.href) ? "page" : undefined}
            className={`flex-1 rounded-full px-3 py-2.5 text-center text-sm lg:px-6 lg:py-3 lg:text-base font-bold whitespace-nowrap transition-colors duration-200 focus-visible:outline-3 focus-visible:outline-gold ${
              isActive(item.href)
                ? "bg-[#faf6ee] text-[#14532d] hover:bg-[#faf6ee]"
                : "text-white hover:bg-white/15 hover:text-white"
            }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </>
  );
}
