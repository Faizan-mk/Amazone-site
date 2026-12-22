"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { mainNav } from "@/lib/site";

/**
 * Main navigation. Centered in the header on desktop and a floating
 * bottom bar on phones (easy thumb reach).
 */
export function NavLinks() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-3 bottom-3 z-50 flex max-w-[calc(100vw-1.5rem)] items-center justify-center gap-1 overflow-x-auto rounded-full bg-green p-1.5 text-center shadow-soft md:static md:inset-auto md:max-w-none md:shrink-0 md:justify-center md:gap-0.5 md:overflow-visible md:bg-transparent md:p-0 md:shadow-none"
    >
      {mainNav.map((item) => {
        const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`shrink-0 rounded-full px-3 py-2.5 text-center text-sm font-bold whitespace-nowrap transition-colors duration-200 focus-visible:outline-3 focus-visible:outline-gold md:px-4 md:text-[15px] ${
              active
                ? "bg-[#faf6ee] text-[#14532d] hover:bg-[#faf6ee] md:bg-green md:text-white md:hover:bg-green-2"
                : "text-white hover:bg-white/15 hover:text-white md:text-ink md:hover:bg-green-soft md:hover:text-green"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
