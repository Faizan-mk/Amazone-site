"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { SearchIcon } from "@/components/icons/Icons";
import { categories, categorySlugs } from "@/lib/categories";
import type { PostMeta } from "@/lib/posts";
import { FilterChips } from "./FilterChips";
import { Masonry } from "./Masonry";
import { PhotoTile, mixWithTiles, tileWeight } from "./PhotoTile";
import { PinCard, pinCardWeight } from "./PinCard";

/**
 * Search box + category filters for the Articles page.
 * State lives in the URL (?q=…&category=…) so filtered views can be shared and bookmarked.
 */
export function ArticlesExplorer({ posts }: { posts: PostMeta[] }) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const query = params.get("q") ?? "";
  // Local copy keeps typing smooth; the URL is updated on every keystroke.
  const [text, setText] = useState(query);
  // Keep the box in sync when arriving from navbar/hero search or back/forward.
  useEffect(() => {
    setText(query);
  }, [query]);
  const rawCategory = params.get("category") ?? "all";
  const category = rawCategory in categories ? rawCategory : "all";

  function update(next: { q?: string; category?: string }) {
    const sp = new URLSearchParams(params.toString());
    if (next.q !== undefined) {
      if (next.q) sp.set("q", next.q);
      else sp.delete("q");
    }
    if (next.category !== undefined) {
      if (next.category !== "all") sp.set("category", next.category);
      else sp.delete("category");
    }
    const qs = sp.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  const visible = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    return posts.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (words.length === 0) return true;
      const haystack = `${p.title} ${p.description} ${p.excerpt} ${categories[p.category].label} ${p.slug.replaceAll("-", " ")}`.toLowerCase();
      return words.every((w) => haystack.includes(w));
    });
  }, [posts, query, category]);

  const isFiltered = category !== "all" || query.trim() !== "";

  const options = [{ value: "all", label: "All" }, ...categorySlugs.map((c) => ({ value: c, label: categories[c].label }))];

  return (
    <div>
      <div className="ns-pop-in mb-8 flex flex-col gap-4">
        <label htmlFor="article-search" className="sr-only">
          Search the guides
        </label>
        <div className="flex max-w-xl items-center gap-2 rounded-full border-[1.5px] border-line bg-white py-1.5 pr-1.5 pl-5 shadow-[0_10px_30px_-16px_rgb(0_0_0/0.25)] transition-colors focus-within:border-green">
          <SearchIcon className="shrink-0 text-muted" />
          <input
            id="article-search"
            type="search"
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              update({ q: e.target.value });
            }}
            placeholder="Search finds…"
            autoComplete="off"
            className="min-w-0 flex-1 bg-transparent px-2 py-3 text-base text-ink outline-none"
          />
        </div>
        <FilterChips options={options} value={category} onChange={(c) => update({ category: c })} label="Filter by space" />
      </div>

      <p role="status" className="mb-5 text-sm font-bold text-muted">
        {visible.length === posts.length
          ? `${posts.length} finds`
          : `${visible.length} of ${posts.length} finds`}
      </p>

      {visible.length > 0 ? (
        <Masonry
          items={(isFiltered ? visible.map((post, index) => ({ kind: "post" as const, post, index })) : mixWithTiles(visible)).map(
            (item) =>
              item.kind === "post"
                ? { key: item.post.slug, weight: pinCardWeight(item.index), node: <PinCard post={item.post} index={item.index} headingLevel={2} priority={item.index === 0} /> }
                : { key: item.tile.id, weight: tileWeight(item.tile), node: <PhotoTile tile={item.tile} /> },
          )}
        />
      ) : (
        <div className="ns-pop-in rounded-3xl border border-line bg-white p-10 text-center">
          <p className="font-serif text-2xl text-green">No finds match that yet.</p>
          <p className="mt-2 text-muted">Try a shorter word like “kitchen”, “party” or “gift” — or browse the latest picks below.</p>
          <button
            type="button"
            onClick={() => {
              setText("");
              router.replace(pathname, { scroll: false });
            }}
            className="ns-btn mt-5 min-h-11 cursor-pointer rounded-full bg-green px-6 font-extrabold text-white hover:bg-green-2"
          >
            Clear search
          </button>
        </div>
      )}
    </div>
  );
}
