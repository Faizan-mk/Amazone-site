import Image from "next/image";
import Link from "next/link";
import { getImage, getImagePosition } from "@/assets/images";
import { ArrowRight } from "@/components/icons/Icons";
import { CategoryTag } from "@/components/ui/CategoryTag";
import type { PostMeta } from "@/lib/posts";
import { absoluteUrl } from "@/lib/site";
import { SaveFindButton } from "./SavedFinds";
import { SaveToPinterest } from "./SaveToPinterest";

/** Varying photo shapes give the Pinterest-style masonry its rhythm. */
const ASPECTS = ["aspect-[3/4]", "aspect-square", "aspect-[2/3]", "aspect-[4/5]"];
const ASPECT_RATIOS = [4 / 3, 1, 3 / 2, 5 / 4];

/** Estimated card height relative to its width, used by the masonry layout. */
export function pinCardWeight(index: number, showExcerpt = index % 2 === 0): number {
  // Cards now show the full portrait picture (9:16 frame), so estimate that height.
  return 16 / 9 + 0.72 + (showExcerpt ? 0.3 : 0);
}

type Props = {
  post: PostMeta;
  index?: number;
  showExcerpt?: boolean;
  /** 3 under a section H2 (default); 2 when cards sit directly under the page H1. */
  headingLevel?: 2 | 3;
  /** Load this card's photo first: use for the first card above the fold. */
  priority?: boolean;
};

/**
 * Pinterest-style card. The whole card is clickable through the title link,
 * while the Save button stays a separate control next to it (not nested inside the link).
 */
export function PinCard({ post, index = 0, showExcerpt = index % 2 === 0, headingLevel = 3, priority = false }: Props) {
  const img = getImage(post.image);
  const portrait = img.height > img.width;
  const href = `/articles/${post.slug}`;
  const Heading = headingLevel === 2 ? "h2" : "h3";

  return (
    <article className="group relative mb-5 break-inside-avoid overflow-hidden rounded-[20px] bg-white pb-4 shadow-[0_10px_28px_rgb(0_0_0/0.10)] transition duration-300 ease-soft hover:-translate-y-2 hover:shadow-[0_24px_48px_rgb(20_83_45/0.22)] hover:ring-2 hover:ring-green/30 focus-within:-translate-y-2 active:scale-[0.98]">
      <div className={`relative overflow-hidden bg-sand ${portrait ? "aspect-[9/16]" : ASPECTS[index % ASPECTS.length]}`}>
        <Image
          src={img}
          alt={post.imageAlt}
          fill
          preload={priority}
          fetchPriority={priority ? "high" : undefined}
          placeholder="blur"
          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 300px"
          className="object-cover transition duration-700 ease-soft group-hover:scale-[1.04] group-hover:brightness-105 group-hover:saturate-[1.08]"
          style={{ objectPosition: getImagePosition(post.image) }}
        />
        <CategoryTag category={post.category} className="absolute top-2.5 left-2.5" />
      </div>

      <SaveToPinterest
        url={absoluteUrl(href)}
        media={absoluteUrl(img.src)}
        description={post.title}
        className="absolute top-5 right-5 z-10 opacity-100 md:-translate-y-1 md:opacity-0 md:group-focus-within:translate-y-0 md:group-focus-within:opacity-100 md:group-hover:translate-y-0 md:group-hover:opacity-100"
      />

      <Heading className="mx-4 mt-4 mb-1.5 text-[1.15rem] leading-snug font-extrabold transition-colors group-hover:text-green">
        <Link href={href} className="after:absolute after:inset-0 after:rounded-3xl">
          {post.title}
        </Link>
      </Heading>
      {showExcerpt && <p className="mx-4 mb-3 text-[15px] leading-normal text-muted">{post.excerpt}</p>}
      {post.amazonHref && (
        <div className="relative z-10 mx-4 mb-3">
          <a
            href={post.amazonHref}
            target="_blank"
            rel="sponsored nofollow noopener"
            aria-label={`Check price on Amazon: ${post.title}`}
            className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-green px-5 font-extrabold text-white transition duration-300 group-hover:bg-green-2 group-hover:shadow-[0_10px_24px_rgb(20_83_45/0.35)] hover:-translate-y-0.5 active:scale-[0.98]"
          >
            Check price on Amazon <ArrowRight size={16} />
          </a>
          <p className="mt-1.5 text-center text-[11px] leading-tight text-muted">
            Paid link. As an Amazon Associate I earn from qualifying purchases.
          </p>
        </div>
      )}
      <div className="mx-4 flex items-center justify-between text-[13px] font-bold text-muted">
        <span>{post.readingMinutes} min read</span>
        <span className="flex items-center gap-2">
          <SaveFindButton find={{ slug: post.slug, title: post.title, imageSrc: img.src }} />
          <span className="grid size-9 place-items-center rounded-full bg-cream-2 text-green transition-colors group-hover:bg-green group-hover:text-white" aria-hidden="true">
            <ArrowRight size={16} />
          </span>
        </span>
      </div>
    </article>
  );
}
