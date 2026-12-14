import type { ReactNode } from "react";

/** Simple heading + text block used on the Privacy Policy and Disclosure pages. */
export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="font-serif text-3xl leading-tight text-green">{title}</h2>
      <div className="mt-3 grid gap-3 text-[17px] leading-relaxed text-ink [&_a]:font-bold [&_a]:text-green [&_a]:underline [&_a]:decoration-gold [&_a]:underline-offset-4 [&_ul]:list-disc [&_ul]:pl-5 [&_li+li]:mt-1.5">
        {children}
      </div>
    </section>
  );
}
