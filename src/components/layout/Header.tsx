import Link from "next/link";
import { getImage } from "@/assets/images";
import { SearchBox, type SearchItem } from "@/components/search/SearchBox";
import { categories } from "@/lib/categories";
import { getAllPostMeta } from "@/lib/posts";
import { Logo } from "./Logo";
import { NavLinks } from "./NavLinks";
import { ThemeToggle } from "./ThemeToggle";

/** Announcement bar + white navbar (Design 1 "Light Clean"). */
export function Header() {
  const searchIndex: SearchItem[] = getAllPostMeta().map((p) => ({
    slug: p.slug,
    title: p.title,
    description: p.description,
    categoryLabel: categories[p.category].label,
    imageSrc: getImage(p.image).src,
  }));

  return (
    <>
      <div className="bg-green px-4 py-2.5 text-center text-sm font-extrabold text-white">
        ✨ A new Amazon find every single day — today&apos;s pick is live 👇
      </div>
      <header className="sticky top-0 z-40 bg-white shadow-[0_6px_24px_rgb(0_0_0/0.08)]">
        <div className="relative mx-auto flex w-full max-w-[1240px] flex-wrap items-center gap-x-1.5 gap-y-2.5 px-2.5 py-3 min-[400px]:gap-x-2.5 sm:gap-x-4 sm:px-5 sm:py-3.5 lg:flex-nowrap lg:gap-x-5">
          <div className="order-1 shrink-0 pl-1 sm:pl-4">
            <Logo tone="dark" compact />
          </div>
          <div className="order-3 flex min-w-0 flex-1 justify-end px-1 sm:px-2 lg:order-2 lg:absolute lg:top-1/2 lg:left-1/2 lg:w-[min(620px,52vw)] lg:flex-none lg:-translate-x-1/2 lg:-translate-y-1/2">
            <NavLinks />
          </div>
          <SearchBox posts={searchIndex} variant="nav" placeholder="Search finds…" />
          <div className="order-2 hidden shrink-0 items-center gap-3 lg:order-4 lg:flex">
            <ThemeToggle />
            <Link
              href="/articles"
              className="hidden min-h-12 xl:inline-flex shrink-0 items-center rounded-full bg-green px-6 font-extrabold whitespace-nowrap text-white transition hover:-translate-y-0.5 hover:bg-green-2 "
            >
              Shop today&apos;s pick
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}
