import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { ProductPick } from "@/components/blog/ProductPick";
import { Photo } from "./Photo";
import { Tip } from "./Tip";

function slugify(text: unknown): string {
  return String(text)
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

/** Components available inside every .mdx post. */
export const mdxComponents = {
  h2: ({ children, ...rest }: ComponentPropsWithoutRef<"h2">) => (
    <h2 id={slugify(children)} {...rest}>
      {children}
    </h2>
  ),
  h3: ({ children, ...rest }: ComponentPropsWithoutRef<"h3">) => (
    <h3 id={slugify(children)} {...rest}>
      {children}
    </h3>
  ),
  a: ({ href = "", children, ...rest }: ComponentPropsWithoutRef<"a">) =>
    href.startsWith("/") ? (
      <Link href={href} {...rest}>
        {children}
      </Link>
    ) : (
      <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
      </a>
    ),
  Photo,
  ProductPick,
  Tip,
};
