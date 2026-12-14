"use client";

import { Fragment, useEffect, useSyncExternalStore, type ReactNode } from "react";
import { notifyLayoutChanged } from "@/components/motion/MotionProvider";

export type MasonryItem = {
  key: string;
  node: ReactNode;
  /** Estimated height relative to the card's width (e.g. 1.33 for a 3:4 photo). */
  weight: number;
};

const BREAKPOINTS = [
  { query: "(min-width: 1280px)", columns: 4 },
  { query: "(min-width: 1024px)", columns: 3 },
  { query: "(min-width: 640px)", columns: 2 },
];

function subscribe(onChange: () => void) {
  const lists = BREAKPOINTS.map((b) => window.matchMedia(b.query));
  lists.forEach((l) => l.addEventListener("change", onChange));
  return () => lists.forEach((l) => l.removeEventListener("change", onChange));
}

function getColumns() {
  return BREAKPOINTS.find((b) => window.matchMedia(b.query).matches)?.columns ?? 1;
}

/**
 * Pinterest-style masonry. Each item goes into the currently shortest column,
 * so all columns end at nearly the same height (no big empty gaps).
 * Before JavaScript runs, it falls back to CSS columns so content is always visible.
 */
export function Masonry({ items, maxColumns = 4 }: { items: MasonryItem[]; maxColumns?: number }) {
  const detected = useSyncExternalStore(subscribe, getColumns, () => 0);
  const columns = detected ? Math.min(detected, maxColumns) : 0;

  useEffect(() => {
    if (columns) notifyLayoutChanged();
  }, [columns, items]);

  if (!columns) {
    const fallback = maxColumns >= 4 ? "sm:columns-2 lg:columns-3 xl:columns-4" : "sm:columns-2 lg:columns-3";
    return (
      <div className={`columns-1 gap-5 ${fallback}`}>
        {items.map((i) => (
          <Fragment key={i.key}>{i.node}</Fragment>
        ))}
      </div>
    );
  }

  const stacks: MasonryItem[][] = Array.from({ length: columns }, () => []);
  const heights = new Array<number>(columns).fill(0);
  for (const item of items) {
    const shortest = heights.indexOf(Math.min(...heights));
    stacks[shortest].push(item);
    heights[shortest] += item.weight + 0.08; // + gap between cards
  }

  return (
    <div className="grid items-start gap-5" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
      {stacks.map((stack, i) => (
        <div key={i} data-reveal-batch>
          {stack.map((item) => (
            <Fragment key={item.key}>{item.node}</Fragment>
          ))}
        </div>
      ))}
    </div>
  );
}
