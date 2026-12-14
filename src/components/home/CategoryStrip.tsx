import Link from "next/link";
import { categoryIcons } from "@/components/icons/Icons";
import { categories, categorySlugs } from "@/lib/categories";

/** Horizontally scrollable row of categories with icons. */
export function CategoryStrip() {
  return (
    <nav data-reveal-batch aria-label="Browse by space" className="flex snap-x gap-3 overflow-x-auto px-0.5 pt-2 pb-4">
      {categorySlugs.map((slug) => {
        const Icon = categoryIcons[slug];
        const tint = categories[slug].tint === "gold" ? "bg-gold-soft" : "bg-green-soft";
        return (
          <Link
            key={slug}
            href={`/articles?category=${slug}`}
            className="flex shrink-0 snap-start items-center gap-2.5 rounded-full border-[1.5px] border-line bg-white py-2 pr-5 pl-2 text-[15px] font-extrabold transition duration-200 hover:-translate-y-0.5 hover:border-green"
          >
            <span className={`grid size-10 place-items-center rounded-full text-green ${tint}`}>
              <Icon size={22} />
            </span>
            {categories[slug].label}
          </Link>
        );
      })}
    </nav>
  );
}
