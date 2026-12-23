"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useId, useMemo, useRef, useState } from "react";
import { SearchIcon } from "@/components/icons/Icons";

export type SearchItem = {
  slug: string;
  title: string;
  description: string;
  categoryLabel: string;
  imageSrc: string;
};

/**
 * Live search with suggestions: typing any letter/word shows matching
 * posts with pictures straight away (navbar + hero, mobile + PC).
 * Enter / "See all results" goes to Articles filtered by the same words.
 */
export function SearchBox({
  posts,
  variant,
  placeholder,
}: {
  posts: SearchItem[];
  variant: "nav" | "hero";
  placeholder: string;
}) {
  const router = useRouter();
  const inputId = useId();
  const listId = useId();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const blurTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { results, totalMatches } = useMemo(() => {
    // One letter is enough: match it anywhere in the product name,
    // description, category or slug. Rank names where a word starts
    // with the typed letter/word first, so "m" shows Milk/Mask/Mist
    // before names that merely contain the letter.
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (words.length === 0) return { results: [] as SearchItem[], totalMatches: 0 };
    const matched = posts
      .map((p) => {
        const title = p.title.toLowerCase();
        const haystack = `${title} ${p.description.toLowerCase()} ${p.categoryLabel.toLowerCase()} ${p.slug.replaceAll("-", " ")}`;
        if (!words.every((w) => haystack.includes(w))) return null;
        const titleWords = title.split(/[^a-z0-9]+/).filter(Boolean);
        const score = words.reduce((s, w) => {
          if (title.startsWith(w)) return s + 6;
          if (titleWords.some((tw) => tw.startsWith(w))) return s + 5;
          if (title.includes(w)) return s + 3;
          if (p.slug.includes(w)) return s + 2;
          return s + 1;
        }, 0);
        return { post: p, score };
      })
      .filter((r): r is { post: SearchItem; score: number } => r !== null)
      .sort((a, b) => b.score - a.score || a.post.title.length - b.post.title.length);
    return { results: matched.slice(0, 8).map((r) => r.post), totalMatches: matched.length };
  }, [posts, query]);

  const showList = open && query.trim().length > 0;

  function update(value: string) {
    setQuery(value);
    setOpen(true);
    setActive(-1);
  }

  function goToResults() {
    const q = query.trim();
    setOpen(false);
    router.push(q ? `/articles?q=${encodeURIComponent(q)}` : "/articles");
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown" && results.length > 0) {
      e.preventDefault();
      setOpen(true);
      setActive((a) => Math.min(a + 1, results.length - 1));
    } else if (e.key === "ArrowUp" && results.length > 0) {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, -1));
    } else if (e.key === "Enter" && showList && active >= 0 && results[active]) {
      e.preventDefault();
      setOpen(false);
      router.push(`/articles/${results[active].slug}`);
    } else if (e.key === "Escape") {
      setOpen(false);
      setActive(-1);
    }
  }

  const isHero = variant === "hero";

  return (
    <div
      className={
        isHero
          ? "relative z-50 w-full max-w-[34rem]"
          : "relative z-50 col-span-3 row-start-2 w-full min-w-0 lg:col-span-1 lg:col-start-3 lg:row-start-1 lg:w-52 lg:shrink-0 xl:w-60"
      }
    >
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          goToResults();
        }}
        className={
          isHero
            ? "flex items-center gap-1.5 rounded-full border-[1.5px] border-line bg-white py-1.5 pr-1.5 pl-5 shadow-[0_10px_30px_-16px_rgb(0_0_0/0.25)] transition-colors focus-within:border-green"
            : "flex items-center gap-2 rounded-full bg-green-soft px-4 py-2"
        }
      >
        <SearchIcon className="shrink-0 text-muted" />
        <label htmlFor={inputId} className="sr-only">
          Search finds
        </label>
        <input
          id={inputId}
          name="q"
          type="text"
          inputMode="search"
          enterKeyHint="search"
          value={query}
          placeholder={placeholder}
          autoComplete="off"
          role="combobox"
          aria-expanded={showList}
          aria-controls={listId}
          aria-activedescendant={active >= 0 ? `${listId}-${active}` : undefined}
          onChange={(e) => update(e.target.value)}
          onInput={(e) => update(e.currentTarget.value)}
          onClick={() => setOpen(true)}
          onFocus={() => {
            if (blurTimer.current) clearTimeout(blurTimer.current);
            setOpen(true);
          }}
          onBlur={() => {
            blurTimer.current = setTimeout(() => setOpen(false), 200);
          }}
          onKeyDown={onKeyDown}
          className={
            isHero
              ? "min-w-0 flex-1 bg-transparent px-2 py-3 text-base text-ink outline-none"
              : "min-w-0 flex-1 bg-transparent text-[15px] text-ink outline-none"
          }
        />
        {isHero && (
          <button
            type="submit"
            className="min-h-12 shrink-0 cursor-pointer rounded-full bg-green px-6 font-extrabold text-white transition-colors hover:bg-green-2"
          >
            Search
          </button>
        )}
      </form>

      {showList && (
        <div
          onMouseDown={(e) => e.preventDefault()}
          className={`absolute top-[calc(100%+8px)] z-[100] overflow-hidden rounded-3xl border border-line bg-white text-left shadow-[0_24px_50px_-20px_rgb(0_0_0/0.35)] ${
            isHero ? "inset-x-0" : "right-0 w-[min(22rem,calc(100vw-2rem))]"
          }`}
        >
          {results.length > 0 ? (
            <>
              <ul id={listId} role="listbox" aria-label="Matching finds" className="max-h-[70vh] overflow-y-auto py-2">
                {results.map((p, i) => (
                  <li key={p.slug} id={`${listId}-${i}`} role="option" aria-selected={i === active}>
                    <Link
                      href={`/articles/${p.slug}`}
                      onMouseEnter={() => setActive(i)}
                      onClick={() => setOpen(false)}
                      className={`flex items-center gap-3 px-4 py-2.5 text-left transition-colors ${
                        i === active ? "bg-green-soft" : "bg-white"
                      }`}
                    >
                      <span className="relative block h-14 w-10 shrink-0 overflow-hidden rounded-lg bg-sand">
                        <Image src={p.imageSrc} alt={p.title} fill sizes="40px" className="object-cover" unoptimized />
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate font-extrabold text-ink">{p.title}</span>
                        <span className="block text-[13px] font-bold text-muted">{p.categoryLabel}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={goToResults}
                className="block w-full cursor-pointer border-t border-line bg-green-soft px-4 py-3 text-left font-extrabold text-green transition-colors hover:bg-sage"
              >
                See all {totalMatches} results for “{query.trim()}” →
              </button>
            </>
          ) : (
            <p className="px-4 py-4 font-bold text-muted">
              No finds match “{query.trim()}” yet — try “kitchen”, “party” or “gift”.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
