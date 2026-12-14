import { images, type ImageKey } from "@/assets/images";
import { PinterestIcon } from "@/components/icons/Icons";
import { siteConfig } from "@/lib/site";

const boards: { name: string; photos: [ImageKey, ImageKey, ImageKey] }[] = [
  { name: "Small Kitchen Ideas", photos: ["small-kitchen", "white-kitchen", "apartment-kitchen"] },
  { name: "Pantry Organization", photos: ["pantry-shelves", "pantry-jars", "jar-wall"] },
  { name: "Renter-Friendly Storage", photos: ["towel-hooks", "apartment-kitchen", "cabinet-shelves"] },
  { name: "Bathroom Storage", photos: ["bathroom-vanity", "towel-hooks", "glass-jar"] },
];

/** Big green Pinterest follow block with board previews. */
export function PinterestCta() {
  return (
    <section aria-labelledby="pin-heading" className="py-6">
      <div data-reveal className="grid grid-cols-1 items-center gap-10 *:min-w-0 overflow-hidden rounded-[40px] bg-green p-7 text-cream sm:p-14 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <h2 id="pin-heading" className="font-serif text-[clamp(2.1rem,4vw,2.9rem)] leading-tight">
            Your next tidy idea is on Pinterest
          </h2>
          <p className="mt-3.5 mb-7 max-w-md text-lg text-[#cfddcf]">
            Follow along for fresh pins every week on pantries, drawers, bathrooms and renter-friendly storage.
          </p>
          <a
            href={siteConfig.pinterestUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-gold px-7 font-extrabold text-green transition hover:-translate-y-0.5 hover:bg-gold-2"
          >
            <PinterestIcon size={18} />
            Follow {siteConfig.pinterestHandle}
          </a>
        </div>

        <ul data-reveal-batch className="grid grid-cols-2 gap-3.5">
          {boards.map((b) => (
            <li key={b.name}>
              <a
                href={siteConfig.pinterestUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-[20px] border border-white/10 bg-white/5 p-2.5 transition-colors hover:bg-white/10"
              >
                <span className="grid h-28 grid-cols-[2fr_1fr] grid-rows-2 gap-1 overflow-hidden rounded-xl" aria-hidden="true">
                  {b.photos.map((key, i) => (
                    <span
                      key={key + i}
                      className={`bg-sage bg-cover bg-center ${i === 0 ? "row-span-2" : ""}`}
                      style={{ backgroundImage: `url(${images[key].src})` }}
                    />
                  ))}
                </span>
                <span className="mt-2.5 block px-1 text-[15px] font-extrabold">{b.name}</span>
                <span className="block px-1 text-[13px] text-[#b9cbb9]">Pinterest board</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
