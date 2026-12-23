"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { notifyLayoutChanged } from "@/components/motion/MotionProvider";

export type SavedFind = { slug: string; title: string; imageSrc: string };

const SAVED_KEY = "nestsorted-saved-finds";
const RECENT_KEY = "nestsorted-recently-viewed";

function read(key: string): SavedFind[] {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? (JSON.parse(raw) as SavedFind[]) : [];
    return Array.isArray(parsed) ? parsed.filter((f) => f && f.slug && f.title) : [];
  } catch {
    return [];
  }
}

function write(key: string, finds: SavedFind[]) {
  try {
    localStorage.setItem(key, JSON.stringify(finds.slice(0, 12)));
  } catch {
    // Storage unavailable — saving simply does nothing.
  }
}

/** Heart button on a card: saves the find on this device (no account needed). */
export function SaveFindButton({ find }: { find: SavedFind }) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSaved(read(SAVED_KEY).some((f) => f.slug === find.slug));
  }, [find.slug]);

  function toggle() {
    const current = read(SAVED_KEY);
    const next = saved ? current.filter((f) => f.slug !== find.slug) : [find, ...current];
    write(SAVED_KEY, next);
    setSaved(!saved);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={saved}
      aria-label={saved ? `Remove "${find.title}" from saved finds` : `Save "${find.title}" for later`}
      className="relative z-10 grid size-10 shrink-0 cursor-pointer place-items-center rounded-full bg-cream-2 text-lg transition hover:scale-110"
    >
      <span aria-hidden="true">{saved ? "❤️" : "🤍"}</span>
    </button>
  );
}

/** Records an article view on this device for the "Recently viewed" row. */
export function RecentTracker({ find }: { find: SavedFind }) {
  useEffect(() => {
    const current = read(RECENT_KEY).filter((f) => f.slug !== find.slug);
    write(RECENT_KEY, [find, ...current]);
  }, [find.slug, find.title, find.imageSrc]);

  return null;
}

function FindRow({ title, finds }: { title: string; finds: SavedFind[] }) {
  if (finds.length === 0) return null;
  return (
    <div className="mt-8">
      <h3 data-reveal className="mb-4 text-center font-serif text-2xl text-green lg:text-left">{title}</h3>
      <div data-reveal-batch className="mx-auto flex w-fit max-w-full snap-x gap-4 overflow-x-auto pb-2 lg:mx-0">
        {finds.map((f) => (
          <Link key={f.slug} href={`/articles/${f.slug}`} className="ns-tile group block w-40 shrink-0 snap-start rounded-[20px]">
            <span className="relative block aspect-[9/16] overflow-hidden rounded-[20px] bg-sand">
              <Image src={f.imageSrc} alt={f.title} fill sizes="160px" className="object-cover" />
            </span>
            <span className="mt-2 line-clamp-2 block text-sm leading-snug font-extrabold text-ink group-hover:underline">
              {f.title}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

/** Homepage rows that only appear when this device has saved/viewed finds. */
export function SavedAndRecent() {
  const [saved, setSaved] = useState<SavedFind[]>([]);
  const [recent, setRecent] = useState<SavedFind[]>([]);

  useEffect(() => {
    setSaved(read(SAVED_KEY));
    setRecent(read(RECENT_KEY));
  }, []);

  useEffect(() => {
    if (saved.length > 0 || recent.length > 0) notifyLayoutChanged();
  }, [saved.length, recent.length]);

  if (saved.length === 0 && recent.length === 0) return null;

  return (
    <section aria-label="Your finds" className="py-6">
      <p data-reveal className="text-center text-[13px] font-extrabold tracking-[0.18em] text-gold-text uppercase lg:text-left">Just for you</p>
      <h2 data-reveal className="mt-2 text-center font-serif text-[clamp(2.1rem,4vw,2.9rem)] leading-[1.05] text-green lg:text-left">Your finds</h2>
      <FindRow title="❤️ Saved finds" finds={saved} />
      <FindRow title="👀 Recently viewed" finds={recent} />
    </section>
  );
}
