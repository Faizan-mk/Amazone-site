import Image from "next/image";
import { getImage } from "@/assets/images";
import { ArrowRight, TagIcon } from "@/components/icons/Icons";

/**
 * Placeholder used until real affiliate links are added.
 * After Amazon Associates approval, replace `href="#affiliate-link"` in the post's
 * .mdx file with your real affiliate link — the button then becomes clickable.
 */
export const AFFILIATE_PLACEHOLDER = "#affiliate-link";

type Props = {
  /** Generic product type, e.g. "Clear stackable drawer bins". */
  name: string;
  /** Why this type of product helps (no invented testing claims). */
  description: string;
  /** Short "best for" line. */
  bestFor?: string;
  /** What to measure or check before buying. */
  lookFor?: string;
  /** Affiliate link. Leave as the placeholder until you have a real link. */
  href?: string;
  /** Optional image key from src/assets/images (your own photo, never an Amazon product photo). */
  image?: string;
  /** Button text once a real link is added. */
  cta?: string;
};

export function ProductPick({
  name,
  description,
  bestFor,
  lookFor,
  href = AFFILIATE_PLACEHOLDER,
  image,
  cta = "See this product",
}: Props) {
  const hasLink = href !== AFFILIATE_PLACEHOLDER && href.trim() !== "" && href !== "#";

  return (
    <aside className="not-prose my-8 overflow-hidden rounded-3xl border border-line bg-white" aria-label={`Product idea: ${name}`}>
      <div className="flex flex-col sm:flex-row">
        {image && (
          <div className="relative aspect-[4/3] w-full shrink-0 bg-sand sm:aspect-auto sm:w-48">
            <Image src={getImage(image)} alt="" fill sizes="(max-width: 640px) 100vw, 192px" className="object-cover" />
          </div>
        )}
        <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-gold-soft px-3 py-1 text-xs font-extrabold tracking-wide text-gold-text uppercase">
            <TagIcon size={13} /> Product idea
          </span>
          <p className="font-serif text-2xl leading-tight text-green">{name}</p>
          <p className="text-base leading-relaxed text-muted">{description}</p>
          {(bestFor || lookFor) && (
            <dl className="grid gap-1.5 text-[15px]">
              {bestFor && (
                <div>
                  <dt className="inline font-extrabold text-ink">Best for: </dt>
                  <dd className="inline text-muted">{bestFor}</dd>
                </div>
              )}
              {lookFor && (
                <div>
                  <dt className="inline font-extrabold text-ink">Check before buying: </dt>
                  <dd className="inline text-muted">{lookFor}</dd>
                </div>
              )}
            </dl>
          )}
          {hasLink ? (
            <a
              href={href}
              target="_blank"
              rel="sponsored nofollow noopener noreferrer"
              className="mt-1 inline-flex min-h-11 w-fit items-center gap-2 rounded-full bg-green px-5 font-extrabold text-white no-underline transition-colors hover:bg-green-2"
            >
              {cta} <ArrowRight size={16} />
            </a>
          ) : (
            <span className="mt-1 inline-flex min-h-11 w-fit items-center rounded-full bg-cream-2 px-5 text-sm font-extrabold text-muted">
              Product link coming soon
            </span>
          )}
        </div>
      </div>
    </aside>
  );
}
