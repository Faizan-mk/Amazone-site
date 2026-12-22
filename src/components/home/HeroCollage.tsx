import Image from "next/image";
import { images } from "@/assets/images";

const tiles = [
  { img: images["sequin-party-dress-new-year"], label: "Party", priority: true, cls: "translate-y-6" },
  { img: images["handheld-milk-frother-coffee"], label: "Kitchen", cls: "" },
  { img: images["galaxy-star-projector-bedroom"], label: "Cozy", cls: "translate-y-10" },
];

/**
 * Hero picture collage. Portrait pictures keep their full 9:16 frame
 * (no half-cut cropping), matching the article/card rule.
 */
export function HeroCollage({ guideCount }: { guideCount: number }) {
  return (
    <div className="relative mx-auto w-full max-w-[560px] pb-14" aria-hidden="true">
      <div className="grid grid-cols-3 gap-3.5">
        {tiles.map((t) => (
          <div
            key={t.label}
            data-collage-tile
            className={`relative aspect-[9/16] overflow-hidden rounded-[20px] bg-sand shadow-soft ${t.cls}`}
          >
            <Image
              src={t.img}
              alt=""
              fill
              preload={t.priority}
              placeholder="blur"
              sizes="(max-width: 720px) 30vw, 180px"
              className="object-cover"
            />
            <span className="absolute bottom-3 left-1/2 z-10 -translate-x-1/2 rounded-full bg-[#faf6ee] px-3 py-1 text-xs font-extrabold whitespace-nowrap text-[#14532d]">
              {t.label}
            </span>
          </div>
        ))}
      </div>
      <div
        data-float
        className="absolute bottom-0 left-1/2 z-10 grid size-24 -translate-x-1/2 -rotate-6 place-items-center rounded-full bg-gold p-2.5 text-center text-[13px] leading-tight font-extrabold text-[#14532d] shadow-soft"
      >
        <span>
          <b className="block font-serif text-[30px] leading-none font-normal">{guideCount}+</b>
          daily finds
        </span>
      </div>
    </div>
  );
}
