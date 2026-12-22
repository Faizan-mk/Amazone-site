import Link from "next/link";
import { LogoMark } from "@/components/icons/Icons";

export function Logo({ tone = "light", compact = false }: { tone?: "light" | "dark"; compact?: boolean }) {
  return (
    <Link href="/" aria-label="NestSorted home" className={compact ? "flex items-center gap-1 font-serif text-[0.85rem] leading-none whitespace-nowrap min-[400px]:gap-1.5 min-[400px]:text-[1.05rem] sm:gap-2.5 sm:text-[1.6rem]" : "flex items-center gap-2.5 font-serif text-[1.6rem] leading-none"}>
      <span className={compact ? "grid size-6 shrink-0 place-items-center rounded-lg bg-gold text-green min-[400px]:size-7 sm:size-9 sm:rounded-xl" : "grid size-9 place-items-center rounded-xl bg-gold text-green"} aria-hidden="true">
        <LogoMark size={20} />
      </span>
      <span className={tone === "light" ? "text-cream" : "text-green"}>
        Nest<i className={tone === "light" ? "text-gold-2" : "text-gold-text"}>Sorted</i>
      </span>
    </Link>
  );
}
