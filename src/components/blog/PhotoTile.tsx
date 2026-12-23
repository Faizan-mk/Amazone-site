import Image from "next/image";
import Link from "next/link";
import { images, type ImageKey } from "@/assets/images";
import { PinterestIcon } from "@/components/icons/Icons";
import { siteConfig } from "@/lib/site";

export type Tile = {
  id: string;
  image: ImageKey;
  alt: string;
  eyebrow: string;
  title: string;
  /** Internal link, or "pinterest" to open the Pinterest profile. */
  href: string;
  aspect: string;
};

/**
 * Photo-only inspiration tiles mixed into the masonry grid.
 * They fill the uneven gaps that Pinterest-style columns leave behind.
 */
export const inspirationTiles: Tile[] = [
  {
    id: "tile-jars",
    image: "glass-jar",
    alt: "Glass jar filled with toothpicks on a wooden counter",
    eyebrow: "Pantry idea",
    title: "Decant once, refill for months",
    href: "/articles/airtight-food-storage-containers-pantry-system",
    aspect: "aspect-[4/5]",
  },
  {
    id: "tile-pinterest",
    image: "drawer-organizer",
    alt: "Wooden cutlery organizer in an open kitchen drawer",
    eyebrow: "On Pinterest",
    title: "More tidy ideas every week",
    href: "pinterest",
    aspect: "aspect-[3/4]",
  },
  {
    id: "tile-hooks",
    image: "towel-hooks",
    alt: "Bath towels hanging on over-the-door hooks",
    eyebrow: "Renter idea",
    title: "Hooks before holes",
    href: "/articles/small-apartment-storage-ideas-renters",
    aspect: "aspect-square",
  },
  {
    id: "tile-counter",
    image: "countertop-utensils",
    alt: "Tidy countertop with a utensil holder and small jars",
    eyebrow: "Kitchen idea",
    title: "Keep one counter stretch clear",
    href: "/articles/small-kitchen-organization-ideas",
    aspect: "aspect-[4/5]",
  },
];

export function PhotoTile({ tile }: { tile: Tile }) {
  const isPinterest = tile.href === "pinterest";
  const tileImg = images[tile.image];
  const portrait = tileImg.height > tileImg.width;
  const cls =
    "group relative mb-5 block w-full break-inside-avoid overflow-hidden rounded-3xl bg-sand transition duration-300 ease-soft hover:-translate-y-2 hover:shadow-[0_24px_48px_rgb(0_0_0/0.25)] hover:ring-2 hover:ring-green/30 active:scale-[0.98]";

  const inner = (
    <>
      <div className={`relative ${portrait ? "aspect-[9/16]" : tile.aspect}`}>
        <Image
          src={tileImg}
          alt={tile.alt}
          fill
          placeholder="blur"
          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 300px"
          className="object-cover transition duration-700 ease-soft group-hover:scale-[1.04] group-hover:brightness-105"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-5 text-white">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-extrabold backdrop-blur-sm">
            {isPinterest && <PinterestIcon size={12} />}
            {tile.eyebrow}
          </span>
          <p className="mt-2 font-serif text-2xl leading-tight">{tile.title}</p>
        </div>
      </div>
    </>
  );

  return isPinterest ? (
    <a href={siteConfig.pinterestUrl} target="_blank" rel="noopener noreferrer" className={cls}>
      {inner}
    </a>
  ) : (
    <Link href={tile.href} className={cls}>
      {inner}
    </Link>
  );
}

const TILE_RATIOS: Record<string, number> = { "aspect-[4/5]": 5 / 4, "aspect-[3/4]": 4 / 3, "aspect-square": 1 };

/** Estimated tile height relative to its width, used by the masonry layout. */
export function tileWeight(tile: Tile): number {
  return TILE_RATIOS[tile.aspect] ?? 1.2;
}

/** Slots after which a tile is inserted (0-based post index). */
const TILE_SLOTS = [2, 5, 8, 9];

/** Mixes inspiration tiles between posts so every masonry column ends at a similar height. */
export function mixWithTiles<T>(posts: T[]): ({ kind: "post"; post: T; index: number } | { kind: "tile"; tile: Tile })[] {
  const out: ({ kind: "post"; post: T; index: number } | { kind: "tile"; tile: Tile })[] = [];
  let t = 0;
  posts.forEach((post, index) => {
    out.push({ kind: "post", post, index });
    if (TILE_SLOTS.includes(index) && t < inspirationTiles.length) out.push({ kind: "tile", tile: inspirationTiles[t++] });
  });
  return out;
}
