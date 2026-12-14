"use client";

import { BookmarkIcon } from "@/components/icons/Icons";

type Props = {
  /** Absolute URL of the page being saved. */
  url: string;
  /** Absolute URL of the image Pinterest should use. */
  media: string;
  description: string;
  className?: string;
  label?: string;
};

/** Opens Pinterest's own "Save" dialog for a page. No Pinterest script is loaded on the site. */
export function SaveToPinterest({ url, media, description, className = "", label = "Save" }: Props) {
  function save() {
    const share = new URL("https://www.pinterest.com/pin/create/button/");
    share.searchParams.set("url", url);
    share.searchParams.set("media", media);
    share.searchParams.set("description", description);
    window.open(share.toString(), "_blank", "noopener,noreferrer,width=750,height=640");
  }

  return (
    <button
      type="button"
      onClick={save}
      aria-label={`Save "${description}" to Pinterest`}
      className={`inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full bg-pin px-4 text-sm font-extrabold text-white transition hover:brightness-110 ${className}`}
    >
      <BookmarkIcon size={14} fill="currentColor" stroke="none" />
      {label}
    </button>
  );
}
