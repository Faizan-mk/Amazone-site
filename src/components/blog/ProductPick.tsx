import { ArrowRight, TagIcon } from "@/components/icons/Icons";

/**
 * "Our pick" box for one Amazon affiliate product inside an article.
 *
 * Amazon Associates rules this component follows:
 * - Text only: no Amazon product photos, no Amazon logo.
 * - No prices, ratings, review counts, discounts or "best seller" claims.
 * - The link is used exactly as given, opens in a new tab and is marked rel="sponsored nofollow noopener".
 * - A "Paid link" disclosure line is shown directly below the box.
 *
 * Usage in a post (.mdx):
 *   <ProductPick
 *     name="Product name"
 *     description="Two or three honest sentences about why it fits this article's problem."
 *     href="https://www.amazon.com/dp/XXXXXXXXXX/?tag=nestsorted08-20"
 *   />
 */
type Props = {
  /** Product name, as listed on Amazon. */
  name: string;
  /** 2–3 honest sentences. No testing claims, no invented features. */
  description: string;
  /** Full Amazon affiliate URL, used exactly as given. */
  href: string;
  /** Show the "Paid link" line above the box instead of below it. */
  disclosureAbove?: boolean;
};

export const PAID_LINK_DISCLOSURE = "Paid link. As an Amazon Associate I earn from qualifying purchases.";

export function ProductPick({ name, description, href, disclosureAbove = false }: Props) {
  const disclosure = (
    <p className={`px-1 text-xs text-muted ${disclosureAbove ? "mb-2" : "mt-2"}`}>{PAID_LINK_DISCLOSURE}</p>
  );
  return (
    <div className="not-prose my-8">
      {disclosureAbove && disclosure}
      <aside className="overflow-hidden rounded-[20px] border-2 border-gold bg-green-soft" aria-label={`Our pick: ${name}`}>
        <div className="flex flex-col gap-3 p-5 sm:p-6">
          <p className="inline-flex w-fit items-center gap-1.5 rounded-full bg-gold-soft px-3 py-1 text-xs font-extrabold tracking-wide text-gold-text uppercase">
            <TagIcon size={13} /> Our pick
          </p>
          <p className="font-serif text-2xl leading-tight text-green">{name}</p>
          <p className="text-base leading-relaxed text-muted">{description}</p>
          <a
            href={href}
            target="_blank"
            rel="sponsored nofollow noopener"
            className="mt-1 inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-green px-6 text-lg font-extrabold text-white no-underline transition-colors hover:bg-green-2 sm:w-auto"
          >
            Check price on Amazon <ArrowRight size={16} />
          </a>
          <p className="text-xs text-muted">
            Prices and availability can change — check the current price on Amazon.
          </p>
        </div>
      </aside>
      {!disclosureAbove && disclosure}
    </div>
  );
}
