"use client";

import { useEffect, useState } from "react";

/** Small back-to-top button that appears after scrolling down a long page. */
export function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    function onScroll() {
      setShow(window.scrollY > 900);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!show) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className="ns-rise-in fixed right-4 bottom-24 z-40 grid size-12 cursor-pointer place-items-center rounded-full bg-green text-xl font-extrabold text-white shadow-soft transition hover:-translate-y-0.5 active:scale-95 md:bottom-6"
    >
      <span aria-hidden="true">↑</span>
    </button>
  );
}
