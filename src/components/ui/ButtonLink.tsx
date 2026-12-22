import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "gold" | "outline" | "soft";

const styles: Record<Variant, string> = {
  primary: "bg-green text-white hover:bg-green-2",
  gold: "bg-gold text-[#14532d] hover:bg-gold-2",
  outline: "border-2 border-green text-green hover:bg-green hover:text-white",
  soft: "bg-green-soft text-green hover:bg-sage",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  external?: boolean;
};

export function ButtonLink({ href, children, variant = "primary", className = "", external = false }: Props) {
  const cls = `inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 font-extrabold transition-colors duration-200 ${styles[variant]} ${className}`;
  if (external) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
