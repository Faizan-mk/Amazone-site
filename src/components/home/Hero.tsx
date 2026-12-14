import Link from "next/link";
import { HouseIcon, SearchIcon } from "@/components/icons/Icons";
import { HeroCollage } from "./HeroCollage";

const popular = [
  { label: "20-minute drawer", href: "/articles/organize-messy-kitchen-drawer-20-minutes" },
  { label: "Renter-friendly", href: "/articles?category=renters" },
  { label: "Lazy Susan", href: "/articles/lazy-susan-ideas-cabinets-fridge-pantry" },
];

export function Hero({ guideCount }: { guideCount: number }) {
  return (
    <div className="grid grid-cols-1 items-center gap-12 pt-10 pb-10 *:min-w-0 lg:grid-cols-[1.05fr_.95fr] lg:pt-16">
      <div>
        <span data-intro className="inline-flex items-center gap-2 rounded-full bg-gold-soft px-3.5 py-2 text-[13px] font-extrabold tracking-wide text-gold-text">
          <HouseIcon size={16} />
          For small kitchens, apartments &amp; tiny homes
        </span>
        <h1 data-split className="mt-5 mb-5 font-serif text-[clamp(2.75rem,6vw,4.9rem)] leading-none tracking-tight text-green">
          Small space, <i className="text-gold-text">calm</i> home. One shelf at a time.
        </h1>
        <p data-intro className="mb-7 max-w-[34rem] text-[19px] leading-relaxed text-muted">
          Simple kitchen and home organization ideas for small spaces. Every guide comes with measuring tips, so the
          idea actually fits your space.
        </p>

        {/* Plain GET form: works without JavaScript and lands on the Articles page with the search applied. */}
        <form
          data-intro
          action="/articles"
          method="get"
          role="search"
          className="flex max-w-[34rem] items-center gap-1.5 rounded-full border-[1.5px] border-line bg-white py-1.5 pr-1.5 pl-5 shadow-[0_10px_30px_-16px_rgb(0_0_0/0.25)] transition-colors focus-within:border-green"
        >
          <SearchIcon className="shrink-0 text-muted" />
          <label htmlFor="hero-search" className="sr-only">
            Search the guides
          </label>
          <input
            id="hero-search"
            name="q"
            type="search"
            placeholder="Search “pantry door”, “under sink”…"
            autoComplete="off"
            className="min-w-0 flex-1 bg-transparent px-2 py-3 text-base outline-none"
          />
          <button
            type="submit"
            className="min-h-12 cursor-pointer rounded-full bg-green px-6 font-extrabold text-white transition-colors hover:bg-green-2"
          >
            Search
          </button>
        </form>

        <div data-intro className="mt-4 flex flex-wrap items-center gap-2 text-sm font-bold text-muted">
          <span>Popular:</span>
          {popular.map((p) => (
            <Link key={p.label} href={p.href} className="rounded-full bg-green-soft px-3 py-1.5 text-green transition-colors hover:bg-sage">
              {p.label}
            </Link>
          ))}
        </div>
      </div>

      <HeroCollage guideCount={guideCount} />
    </div>
  );
}
