"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { mainNav } from "@/lib/site";

/**
 * Main navigation. Sits inside the header on desktop and becomes a floating
 * bottom bar on phones (easy thumb reach).
 */
export function NavLinks() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-3 bottom-3 z-50 flex justify-around rounded-full bg-green p-1.5 shadow-soft md:static md:inset-auto md:justify-start md:gap-0.5 md:bg-transparent md:p-0 md:shadow-none"
    >
      {mainNav.map((item) => {
        const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`rounded-full px-3.5 py-2.5 text-sm font-bold transition-colors duration-200 md:px-4 md:text-[15px] ${
              active ? "bg-cream text-green md:bg-green md:text-white" : "text-cream hover:bg-white/10 md:text-ink md:hover:bg-green-soft"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
