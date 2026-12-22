import type { Faq } from "@/lib/posts";

/** Accessible FAQ built on native <details>, so it works without JavaScript. */
export function FaqList({ faqs }: { faqs: Faq[] }) {
  if (faqs.length === 0) return null;
  return (
    <section aria-labelledby="faq-heading" className="mt-14">
      <h2 data-reveal id="faq-heading" className="font-serif text-[clamp(1.75rem,3vw,2.25rem)] leading-tight text-green">
        Frequently asked questions
      </h2>
      <div data-reveal-batch className="mt-5 divide-y divide-line overflow-hidden rounded-3xl border border-line bg-white">
        {faqs.map((f) => (
          <details key={f.question} className="ns-faq group">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 text-lg font-extrabold text-ink [&::-webkit-details-marker]:hidden">
              {f.question}
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-cream-2 text-green transition-transform group-open:rotate-45" aria-hidden="true">
                +
              </span>
            </summary>
            <p className="px-6 pb-5 text-[17px] leading-relaxed text-muted">{f.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
