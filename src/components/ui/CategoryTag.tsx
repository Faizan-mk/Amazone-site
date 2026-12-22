import { categoryLabel } from "@/lib/categories";

/** Small white pill shown on top of card photos. */
export function CategoryTag({ category, className = "" }: { category: string; className?: string }) {
  return (
    <span className={`rounded-full bg-[#faf6ee] px-3 py-1 text-xs font-extrabold text-[#14532d] ${className}`}>
      {categoryLabel(category)}
    </span>
  );
}
