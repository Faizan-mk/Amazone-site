const steps = [
  {
    num: "01",
    title: "Discover",
    text: "We search what people are buying and searching for every day, across every category.",
  },
  {
    num: "02",
    title: "Read the pick",
    text: "A short, honest article: what it is, who it is for, and why people love it.",
  },
  {
    num: "03",
    title: "Buy on Amazon",
    text: "Tap “Check price on Amazon” and buy it there at the best current price.",
  },
];

const promises = ["Practical picks, not fluff", "No fake product reviews", "Made for UK, US & Canada shoppers"];

/** Design 1 "How NestSorted works" numbered steps + trust strip. */
export function HowItWorks() {
  return (
    <section id="how" aria-labelledby="how-heading" className="scroll-mt-28 py-14">
      <p data-reveal className="text-[13px] font-extrabold tracking-[0.18em] text-gold-text uppercase">Simple process</p>
      <h2 data-reveal id="how-heading" className="mt-2 font-serif text-[clamp(2.1rem,4vw,2.9rem)] leading-[1.05] text-green">
        How NestSorted works
      </h2>
      <p data-reveal className="mt-2 max-w-xl text-muted">
        Three steps between you and the thing you didn&apos;t know you needed.
      </p>

      <ol data-reveal-batch className="mt-9 grid gap-5 md:grid-cols-3">
        {steps.map((s) => (
          <li key={s.num} className="ns-card rounded-[20px] bg-green-soft p-7">
            <span className="font-serif text-4xl text-gold-text">{s.num}</span>
            <h3 className="mt-3 mb-1.5 text-xl font-extrabold text-green">{s.title}</h3>
            <p className="text-muted">{s.text}</p>
          </li>
        ))}
      </ol>

      <ul data-reveal-batch className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-bold text-muted">
        {promises.map((p) => (
          <li key={p} className="inline-flex items-center gap-2">
            <span aria-hidden="true" className="text-green">✓</span>
            {p}
          </li>
        ))}
      </ul>
    </section>
  );
}
