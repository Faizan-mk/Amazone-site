import Link from "next/link";
import { LogoMark } from "@/components/icons/Icons";

export function Logo({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <Link href="/" aria-label="NestSorted home" className="flex items-center gap-2.5 font-serif text-[1.6rem] leading-none">
      <span className="grid size-9 place-items-center rounded-xl bg-gold text-green" aria-hidden="true">
        <LogoMark size={20} />
      </span>
      <span className={tone === "light" ? "text-cream" : "text-green"}>
        Nest<i className={tone === "light" ? "text-gold-2" : "text-gold-text"}>Sorted</i>
      </span>
    </Link>
  );
}
