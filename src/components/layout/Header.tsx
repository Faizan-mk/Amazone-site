import Link from "next/link";
import { SearchIcon } from "@/components/icons/Icons";
import { Logo } from "./Logo";
import { NavLinks } from "./NavLinks";
import { ThemeToggle } from "./ThemeToggle";

/** Announcement bar + white navbar (Design 1 "Light Clean"). */
export function Header() {
  return (
    <>
      <div className="bg-green px-4 py-2.5 text-center text-sm font-extrabold text-white">
        ✨ A new Amazon find every single day — today&apos;s pick is live 👇
      </div>
      <header className="sticky top-0 z-40 bg-white shadow-[0_6px_24px_rgb(0_0_0/0.08)]">
        <div className="mx-auto flex w-full max-w-[1240px] flex-wrap items-center gap-x-4 gap-y-3 px-4 py-3.5 sm:px-5 lg:flex-nowrap lg:gap-x-5">
          <Logo tone="dark" />
          <NavLinks />
          <form
            action="/articles"
            method="get"
            role="search"
            className="order-3 flex w-full min-w-0 items-center gap-2 rounded-full bg-green-soft px-4 py-2 lg:order-none lg:ml-auto lg:w-auto lg:max-w-56 lg:flex-1"
          >
            <SearchIcon className="shrink-0 text-muted" />
            <label htmlFor="nav-search" className="sr-only">
              Search finds
            </label>
            <input
              id="nav-search"
              name="q"
              type="search"
              placeholder="Search finds…"
              autoComplete="off"
              className="min-w-0 flex-1 bg-transparent text-[15px] text-ink outline-none lg:w-36"
            />
          </form>
          <div className="ml-auto flex shrink-0 items-center gap-3 lg:ml-0">
            <ThemeToggle />
            <Link
              href="/articles"
              className="hidden min-h-12 shrink-0 items-center rounded-full bg-green px-6 font-extrabold whitespace-nowrap text-white transition hover:-translate-y-0.5 hover:bg-green-2 lg:inline-flex"
            >
              Shop today&apos;s pick
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}
