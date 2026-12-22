"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { mainNav } from "@/lib/site";

/**
 * Main navigation: Home / Articles / About / Contact, always centered
 * in the navbar on mobile and PC.
 */
export function NavLinks() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Main"
      className="mx-auto flex w-fit max-w-full items-center justify-center gap-0 overflow-x-auto rounded-full bg-green p-1 text-center shadow-soft min-[400px]:gap-0.5 sm:p-1.5 lg:shrink-0 lg:overflow-visible lg:bg-transparent lg:p-0 lg:shadow-none"
    >
      {mainNav.map((item) => {
        const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`shrink-0 rounded-full px-1 py-1.5 text-center text-[10.5px] font-bold whitespace-nowrap transition-colors duration-200 focus-visible:outline-3 focus-visible:outline-gold min-[400px]:px-2 min-[400px]:text-xs sm:px-3 sm:py-2.5 sm:text-sm lg:px-4 lg:text-[15px] ${
              active
                ? "bg-[#faf6ee] text-[#14532d] hover:bg-[#faf6ee] lg:bg-green lg:text-white lg:hover:bg-green-2"
                : "text-white hover:bg-white/15 hover:text-white lg:text-ink lg:hover:bg-green-soft lg:hover:text-green"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
