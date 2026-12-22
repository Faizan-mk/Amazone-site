"use client";

import { useEffect, useState } from "react";

/** Dark/light mode toggle for the navbar. Choice is remembered on this device. */
export function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("nestsorted-mode", next ? "dark" : "light");
    } catch {
      // Private mode etc. — the toggle still works for this visit.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      title={dark ? "Light mode" : "Dark mode"}
      className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-full border-2 border-gold text-[15px] transition duration-200 hover:rotate-12 hover:scale-105 min-[400px]:size-9 min-[400px]:text-[17px] sm:size-12 sm:text-[22px]"
    >
      <span aria-hidden="true">{dark ? "☀️" : "🌙"}</span>
    </button>
  );
}
