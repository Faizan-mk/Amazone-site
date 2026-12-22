"use client";

import { useState } from "react";

/** Copy-link share button (Pinterest/Instagram buttons sit next to it). */
export function CopyLinkButton({ url }: { url: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full border-2 border-gold px-4 text-sm font-extrabold text-ink transition hover:bg-gold-soft"
    >
      <span aria-hidden="true">🔗</span> {copied ? "Link copied" : "Copy link"}
    </button>
  );
}
