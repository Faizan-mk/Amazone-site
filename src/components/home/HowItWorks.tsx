import { BookmarkIcon, CheckIcon, GridIcon, RulerIcon } from "@/components/icons/Icons";

const steps = [
  { icon: RulerIcon, title: "Measure one spot", text: "A drawer, a door or a shelf. Each guide shows exactly what to measure.", tint: "bg-cream" },
  { icon: GridIcon, title: "Sort into zones", text: "Group things by how often you use them. Daily items get the best spots.", tint: "bg-gold-soft" },
  { icon: BookmarkIcon, title: "Save & repeat", text: "Pin the idea, try it this weekend, then move to the next small zone.", tint: "bg-cream" },
];

const promises = ["Practical steps, not fluff", "No fake product reviews", "Made for small US homes"];

export function HowItWorks() {
  return (
    <section aria-labelledby="how-heading" className="py-14">
      <div data-reveal className="rounded-[40px] bg-white px-5 py-12 sm:px-11 sm:py-14">
        <h2 id="how-heading" className="text-center font-serif text-[clamp(2.1rem,4vw,2.9rem)] leading-tight text-green">
          How NestSorted works
        </h2>
        <p className="mt-2 text-center text-muted">A small, repeatable system — no full-house overhaul needed.</p>

        <ol data-reveal-batch className="relative mt-9 grid gap-8 md:grid-cols-3 md:before:absolute md:before:inset-x-[12%] md:before:top-9 md:before:border-t-2 md:before:border-dashed md:before:border-line">
          {steps.map(({ icon: Icon, title, text, tint }) => (
            <li key={title} className="relative z-10 px-3 text-center">
              <div className={`mx-auto mb-4 grid size-[72px] place-items-center rounded-3xl border-2 border-line text-green ${tint}`}>
                <Icon size={30} />
              </div>
              <h3 className="mb-1.5 text-xl font-extrabold text-green">{title}</h3>
              <p className="text-muted">{text}</p>
            </li>
          ))}
        </ol>

        <ul className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 border-t border-line pt-7 text-[15px] font-bold text-muted">
          {promises.map((p) => (
            <li key={p} className="inline-flex items-center gap-2">
              <CheckIcon size={18} className="text-green" />
              {p}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
