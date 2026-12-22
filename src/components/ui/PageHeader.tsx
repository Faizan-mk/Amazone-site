import type { ReactNode } from "react";

type Props = { eyebrow?: string; title: string; intro?: ReactNode };

/**
 * Title block used at the top of inner pages (About, Contact, legal pages, Articles).
 * The H1 and intro render visible from the first paint (no intro fade): they are usually the
 * page's Largest Contentful Paint, and hiding them until JavaScript runs slows LCP on phones.
 */
export function PageHeader({ eyebrow, title, intro }: Props) {
  return (
    <div className="pt-12 pb-8 md:pt-16">
      {eyebrow && (
        <p data-intro className="mb-3 text-[13px] font-extrabold tracking-widest text-gold-text uppercase">{eyebrow}</p>
      )}
      <h1 className="font-serif text-[clamp(2.5rem,5.5vw,4rem)] leading-[1.02] text-green">{title}</h1>
      {intro && <div data-intro className="mt-4 max-w-2xl text-[19px] leading-relaxed text-muted">{intro}</div>}
    </div>
  );
}
