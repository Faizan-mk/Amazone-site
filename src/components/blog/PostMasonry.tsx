"use client";

import { useState } from "react";
import type { PostMeta } from "@/lib/posts";
import { categories, type CategorySlug } from "@/lib/categories";
import { FilterChips } from "./FilterChips";
import { Masonry } from "./Masonry";
import { PhotoTile, mixWithTiles, tileWeight } from "./PhotoTile";
import { PinCard, pinCardWeight } from "./PinCard";

type Props = {
  posts: PostMeta[];
  /** Categories offered as quick filters (in addition to "All"). */
  filterCategories?: CategorySlug[];
  heading?: React.ReactNode;
};

/** Masonry grid with quick category filters, used on the homepage. */
export function PostMasonry({ posts, filterCategories = [], heading }: Props) {
  const [filter, setFilter] = useState("all");
  const visible = filter === "all" ? posts : posts.filter((p) => p.category === filter);

  const options = [
    { value: "all", label: "All" },
    ...filterCategories.map((c) => ({ value: c, label: categories[c].label })),
  ];

  return (
    <div>
      <div data-reveal className="mb-7 flex flex-wrap items-end justify-between gap-4">
        {heading}
        {filterCategories.length > 0 && (
          <FilterChips options={options} value={filter} onChange={setFilter} label="Filter guides" />
        )}
      </div>

      <Masonry
        items={(filter === "all" ? mixWithTiles(visible) : visible.map((post, index) => ({ kind: "post" as const, post, index }))).map((item) =>
          item.kind === "post"
            ? { key: item.post.slug, weight: pinCardWeight(item.index), node: <PinCard post={item.post} index={item.index} /> }
            : { key: item.tile.id, weight: tileWeight(item.tile), node: <PhotoTile tile={item.tile} /> },
        )}
      />
      <p role="status" className="py-6 text-center text-muted">
        {visible.length === 0 ? "No guides in this category yet." : ""}
      </p>
    </div>
  );
}
