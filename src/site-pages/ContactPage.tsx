import Image from "next/image";
import { images } from "@/assets/images";
import { PinterestIcon } from "@/components/icons/Icons";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { siteConfig } from "@/lib/site";

const reasons = [
  "Suggest a small-space problem you'd like a guide for",
  "Point out something in a guide that could be clearer",
  "Share a photo of a space you organized with one of our ideas",
];

export function ContactPage() {
  return (
    <Container>
      <PageHeader
        eyebrow="Contact"
        title="Say hello on Pinterest"
        intro="NestSorted doesn't use a contact form or email inbox. The best way to reach us is through our Pinterest profile — send a message or comment on any pin."
      />

      <div data-reveal-batch className="grid grid-cols-1 gap-8 *:min-w-0 lg:grid-cols-[1.2fr_.8fr]">
        <div className="flex flex-col justify-between gap-8 rounded-[32px] bg-green p-8 text-cream sm:p-12">
          <div>
            <span className="grid size-14 place-items-center rounded-2xl bg-gold text-green">
              <PinterestIcon size={28} />
            </span>
            <h2 className="mt-6 font-serif text-[clamp(1.75rem,8vw,2.25rem)] leading-tight break-words">{siteConfig.pinterestHandle}</h2>
            <p className="mt-3 max-w-md text-lg text-[#cfddcf]">
              Follow along for weekly ideas, and use Pinterest messages or comments to get in touch.
            </p>
          </div>
          <ButtonLink href={siteConfig.pinterestUrl} variant="gold" external className="w-fit">
            <PinterestIcon size={18} /> Open our Pinterest profile
          </ButtonLink>
        </div>

        <div className="flex flex-col gap-6">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] bg-sand">
            <Image
              src={images["countertop-utensils"]}
              alt="Tidy kitchen countertop with a utensil holder"
              fill
              placeholder="blur"
              sizes="(max-width: 1024px) 100vw, 420px"
              className="object-cover"
            />
          </div>
          <div className="rounded-3xl border border-line bg-white p-6">
            <h2 className="text-lg font-extrabold text-green">Good reasons to reach out</h2>
            <ul className="mt-3 grid list-disc gap-2 pl-5 text-muted marker:text-gold-text">
              {reasons.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <p className="mt-10 text-muted">
        Looking for something specific first? <ButtonLink href="/articles" variant="soft" className="ml-2">Search the guides</ButtonLink>
      </p>
    </Container>
  );
}
