"use client";

import { useEffect, useState } from "react";
import { SaveToPinterest } from "./SaveToPinterest";

type Props = {
  /** Product name from the article's first "Our pick" box. */
  name: string;
  /** The exact Amazon affiliate URL already used in the article. */
  href: string;
  pageUrl: string;
  imageUrl: string;
  title: string;
};

/**
 * Sticky mobile buy bar: appears after scrolling, so the Amazon button and
 * Save-to-Pinterest stay in thumb reach on long articles.
 */
export function StickyBuyBar({ name, href, pageUrl, imageUrl, title }: Props) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    function onScroll() {
      setShow(window.scrollY > 700);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!show) return null;

  return (
    <div className="ns-rise-in fixed inset-x-3 bottom-[76px] z-40 flex items-center gap-2 rounded-full border border-line bg-white p-2 shadow-soft md:inset-x-auto md:right-6 md:bottom-6 md:max-w-md">
      <span className="hidden min-w-0 flex-1 truncate pl-3 text-sm font-extrabold text-ink sm:block">{name}</span>
      <SaveToPinterest url={pageUrl} media={imageUrl} description={title} label="Save" />
      <a
        href={href}
        target="_blank"
        rel="sponsored nofollow noopener"
        className="ns-btn inline-flex min-h-11 shrink-0 items-center rounded-full bg-green px-5 text-sm font-extrabold text-white hover:bg-green-2"
      >
        Check price on Amazon
      </a>
    </div>
  );
}
