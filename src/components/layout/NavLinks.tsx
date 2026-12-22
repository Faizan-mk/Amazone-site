"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { mainNav } from "@/lib/site";

/**
 * Main navigation: Home / Articles / About / Contact, always centered
 * in the navbar on mobile and PC. The pill stretches across the space
 * between the logo and the day/night toggle so the navbar looks balanced.
 */
export function NavLinks() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Main"
      className="mx-auto flex w-full max-w-[620px] items-center justify-between gap-0.5 overflow-hidden rounded-full bg-green p-1.5 text-center shadow-soft sm:gap-1 sm:p-2"
    >
      {mainNav.map((item) => {
        const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`flex-1 rounded-full px-1 py-2 text-center text-[11.5px] font-bold whitespace-nowrap transition-colors duration-200 focus-visible:outline-3 focus-visible:outline-gold min-[400px]:px-2 min-[400px]:text-[13px] sm:px-4 sm:py-2.5 sm:text-[15px] lg:px-6 lg:py-3 lg:text-base ${
              active
                ? "bg-[#faf6ee] text-[#14532d] hover:bg-[#faf6ee]"
                : "text-white hover:bg-white/15 hover:text-white"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
