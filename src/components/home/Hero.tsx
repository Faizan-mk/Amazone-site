import Link from "next/link";
import { SearchIcon } from "@/components/icons/Icons";
import { HeroCollage } from "./HeroCollage";

const popular = [
  { label: "Milk frother", href: "/articles/handheld-milk-frother-coffee-latte-home" },
  { label: "Lip sleeping mask", href: "/articles/lip-sleeping-mask-dry-lips-winter" },
  { label: "New Year party", href: "/articles?q=new+year" },
  { label: "Steam cleaner", href: "/articles/handheld-steam-cleaner-grout-bathroom-kitchen" },
];

/** Design 1 hero: daily Amazon finds, search, popular searches, stats. */
export function Hero({ guideCount }: { guideCount: number }) {
  return (
    <div className="grid grid-cols-1 items-center gap-12 pt-12 pb-12 *:min-w-0 lg:grid-cols-[1.05fr_.95fr] lg:pt-16">
      <div>
        <span
          data-intro
          className="inline-flex items-center gap-2 rounded-full bg-gold-soft px-3.5 py-2 text-[13px] font-extrabold tracking-[0.18em] text-gold-text uppercase"
        >
          ✨ Daily Amazon Finds
        </span>
        <h1 className="mt-5 mb-5 font-serif text-[clamp(2.75rem,6vw,4.4rem)] leading-[1.04] tracking-tight text-green">
          Things you didn&apos;t know you <i className="text-gold-text">needed</i>, found for you every day.
        </h1>
        <p data-intro className="mb-7 max-w-[34rem] text-[19px] leading-relaxed text-muted">
          Trending products people are actually buying — home, kitchen, beauty, fashion, party, gadgets and gifts.
          One honest pick at a time, no endless scrolling.
        </p>

        <div data-intro className="mb-7 flex flex-wrap gap-3">
          <Link
            href="/articles"
            className="inline-flex min-h-12 items-center rounded-full bg-green px-7 font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-green-2"
          >
            See today&apos;s picks →
          </Link>
          <Link
            href="#how"
            className="inline-flex min-h-12 items-center rounded-full border-2 border-gold px-7 font-extrabold text-ink transition hover:-translate-y-0.5 hover:bg-gold-soft"
          >
            How it works
          </Link>
        </div>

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
            Search the finds
          </label>
          <input
            id="hero-search"
            name="q"
            type="search"
            placeholder="Search “milk frother”, “party dress”…"
            autoComplete="off"
            className="min-w-0 flex-1 bg-transparent px-2 py-3 text-base text-ink outline-none"
          />
          <button
            type="submit"
            className="min-h-12 cursor-pointer rounded-full bg-green px-6 font-extrabold text-white transition-colors hover:bg-green-2"
          >
            Search
          </button>
        </form>

        <div data-intro className="mt-4 flex flex-wrap items-center gap-2 text-sm font-bold text-muted">
          <span>Popular searches:</span>
          {popular.map((p) => (
            <Link
              key={p.label}
              href={p.href}
              className="rounded-full bg-green-soft px-3 py-1.5 text-green transition-colors hover:bg-sage"
            >
              {p.label}
            </Link>
          ))}
        </div>

        <dl data-intro className="mt-9 flex flex-wrap gap-x-10 gap-y-4">
          <div>
            <dt className="sr-only">Product picks</dt>
            <dd className="font-serif text-3xl text-green">{guideCount}+</dd>
            <dd className="text-sm font-bold text-muted">product picks</dd>
          </div>
          <div>
            <dt className="sr-only">New finds</dt>
            <dd className="font-serif text-3xl text-green">Daily</dd>
            <dd className="text-sm font-bold text-muted">new finds</dd>
          </div>
          <div>
            <dt className="sr-only">Honest picks</dt>
            <dd className="font-serif text-3xl text-green">100%</dd>
            <dd className="text-sm font-bold text-muted">honest picks</dd>
          </div>
        </dl>
      </div>

      <HeroCollage guideCount={guideCount} />
    </div>
  );
}
