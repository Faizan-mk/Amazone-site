import Link from "next/link";
import { categoryIcons } from "@/components/icons/Icons";
import { categories, categorySlugs } from "@/lib/categories";

/** Horizontally scrollable row of categories with icons. */
export function CategoryStrip() {
  return (
    <nav data-reveal-batch aria-label="Browse by space" className="flex snap-x flex-wrap justify-center gap-2.5 px-0.5 pt-2 pb-6 lg:justify-start">
      {categorySlugs.map((slug) => {
        const Icon = categoryIcons[slug];
        const tint = categories[slug].tint === "gold" ? "bg-gold-soft" : "bg-green-soft";
        return (
          <Link
            key={slug}
            href={`/articles?category=${slug}`}
            className="flex shrink-0 snap-start items-center gap-2.5 rounded-full bg-green-soft py-2 pr-5 pl-2 text-[15px] font-extrabold text-ink transition duration-200 hover:-translate-y-0.5 hover:bg-green hover:text-white"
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
