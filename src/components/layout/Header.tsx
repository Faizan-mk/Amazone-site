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
        <div className="mx-auto grid w-full max-w-[1240px] grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2.5 px-3 py-3 sm:gap-x-4 sm:px-5 sm:py-3.5 lg:grid-cols-[auto_minmax(0,1fr)_auto_auto] lg:gap-x-5">
          <div className="col-start-1 row-start-1 shrink-0 pl-1 sm:pl-2">
            <Logo tone="dark" compact />
          </div>
          <div className="col-start-3 row-start-1 flex min-w-0 justify-end md:col-start-2 md:w-full md:max-w-[460px] md:justify-self-center lg:max-w-[560px]">
            <NavLinks />
          </div>
          <SearchBox posts={searchIndex} variant="nav" placeholder="Search finds…" />
          <div className="col-start-3 row-start-1 hidden shrink-0 items-center gap-3 justify-self-end md:flex lg:col-start-4">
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
