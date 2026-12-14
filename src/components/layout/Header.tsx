import { PinterestIcon } from "@/components/icons/Icons";
import { siteConfig } from "@/lib/site";
import { Logo } from "./Logo";
import { NavLinks } from "./NavLinks";

export function Header() {
  return (
    <header className="sticky top-0 z-40 px-4 pt-3">
      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-3 rounded-full bg-green py-2 pr-2 pl-5 shadow-soft">
        <Logo />
        <NavLinks />
        <a
          href={siteConfig.pinterestUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-gold px-4 text-sm font-extrabold text-green transition-colors hover:bg-gold-2"
        >
          <PinterestIcon size={16} />
          <span>Follow</span>
        </a>
      </div>
    </header>
  );
}
