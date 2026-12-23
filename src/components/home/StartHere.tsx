import Image from "next/image";
import Link from "next/link";
import { images } from "@/assets/images";
import { SectionHeading } from "@/components/ui/SectionHeading";

const cards = [
  {
    eyebrow: "I have 20 minutes",
    title: "Fix one messy kitchen drawer today",
    cta: "Start the guide",
    href: "/articles/organize-messy-kitchen-drawer-20-minutes",
    img: images["messy-drawer"],
    style: "bg-green text-cream",
    eyebrowStyle: "text-gold-2",
  },
  {
    eyebrow: "My pantry is chaos",
    title: "Build a simple airtight pantry system",
    cta: "See the system",
    href: "/articles/airtight-food-storage-containers-pantry-system",
    img: images["pantry-jars"],
    style: "bg-gold-soft text-ink",
    eyebrowStyle: "text-gold-text",
  },
  {
    eyebrow: "I'm renting",
    title: "Storage ideas with no drilling needed",
    cta: "Renter ideas",
    href: "/articles/small-apartment-storage-ideas-renters",
    img: images["towel-hooks"],
    style: "bg-sage text-ink",
    eyebrowStyle: "text-green",
  },
];

/** Three intent-based entry points for first-time visitors. */
export function StartHere() {
  return (
    <section aria-labelledby="start-heading" className="py-14">
      <SectionHeading id="start-heading" title="Not sure where to start?" subtitle="Pick the one that sounds like you." />
      <div data-reveal-batch className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {cards.map((c) => (
          <Link
            key={c.href}
            href={c.href}
            className={`relative flex min-h-52 flex-col gap-2.5 overflow-hidden rounded-3xl p-7 transition duration-300 hover:-translate-y-1 hover:shadow-soft active:scale-[0.99] ${c.style}`}
          >
            <span className={`max-w-[60%] text-[13px] font-extrabold tracking-wider uppercase ${c.eyebrowStyle}`}>{c.eyebrow}</span>
            <span className="max-w-[85%] pt-14 font-serif text-[28px] leading-[1.1]">{c.title}</span>
            <span className="mt-auto font-extrabold">{c.cta} →</span>
            <span className="absolute top-5 right-5 size-[92px] overflow-hidden rounded-full border-4 border-white/70 shadow-lg" aria-hidden="true">
              <Image src={c.img} alt={c.title} fill sizes="92px" className="object-cover" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
