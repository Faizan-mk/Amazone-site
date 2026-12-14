import Image from "next/image";
import { images } from "@/assets/images";

const tiles = [
  { cls: "collage-t1", img: images["pantry-shelves"], label: "Pantry", alt: "Open pantry shelves with neatly stored containers", priority: true },
  { cls: "collage-t2", img: images["drawer-organizer"], label: "Drawers", alt: "Kitchen drawer with a wooden cutlery organizer" },
  { cls: "collage-t3", img: images["white-kitchen"], label: "Kitchen", alt: "Bright modern kitchen with clear counters" },
  { cls: "collage-t4", img: images["countertop-utensils"], alt: "Tidy countertop with a utensil holder and herbs" },
];

/** Tilted photo collage on the right side of the hero. Decorative, so it is hidden from screen readers. */
export function HeroCollage({ guideCount }: { guideCount: number }) {
  return (
    <div className="collage mx-auto w-full max-w-[560px]" aria-hidden="true">
      {tiles.map((t) => (
        <div key={t.cls} data-collage-tile className={`collage-tile ${t.cls} bg-sand`}>
          <Image
            src={t.img}
            alt=""
            fill
            preload={t.priority}
            placeholder="blur"
            sizes="(max-width: 720px) 45vw, 260px"
            className="object-cover"
          />
          {t.label && (
            <span className="absolute bottom-3 left-3 z-10 rounded-full bg-white/95 px-3 py-1 text-xs font-extrabold text-green">
              {t.label}
            </span>
          )}
        </div>
      ))}
      <div data-float className="absolute top-[150px] left-[42%] z-10 grid size-[92px] -rotate-10 place-items-center rounded-full bg-gold p-2.5 text-center text-[13px] leading-tight font-extrabold text-green shadow-soft md:top-[200px] md:size-28">
        <span>
          <b className="block font-serif text-[30px] leading-none font-normal md:text-[34px]">{guideCount}</b>
          step-by-step guides
        </span>
      </div>
    </div>
  );
}
