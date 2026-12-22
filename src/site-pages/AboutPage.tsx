import Image from "next/image";
import { images } from "@/assets/images";
import { CheckIcon } from "@/components/icons/Icons";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import { webPage } from "@/lib/schema";
import { siteConfig } from "@/lib/site";

const beliefs = [
  { title: "Measure before you buy", text: "Most storage fails because it doesn't fit. Every guide tells you what to measure first." },
  { title: "Small zones, real progress", text: "One drawer or one shelf at a time. Finishable tasks beat weekend-long overhauls." },
  { title: "Honest by default", text: "We describe types of products and what to look for. We never invent reviews or claim to have tested something we haven't." },
  { title: "Renter-friendly first", text: "Many ideas work without drilling, painting or permanent changes, because many small homes are rented." },
];

export function AboutPage() {
  return (
    <Container>
      <JsonLd
        data={webPage({
          type: "AboutPage",
          path: "/about",
          name: "About NestSorted",
          description:
            "NestSorted is an independent blog with practical kitchen and home organization ideas for small apartments, rentals and tiny kitchens.",
          crumbs: [
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ],
        })}
      />
      <div className="grid grid-cols-1 items-center gap-10 *:min-w-0 lg:grid-cols-[1.1fr_.9fr]">
        <PageHeader
          eyebrow="About NestSorted"
          title="Organizing ideas for homes that don't have room to spare"
          intro={
            <p>
              NestSorted is an independent blog about kitchen and home organization for small spaces — apartments,
              starter homes, rentals and any kitchen where the counter fills up fast.
            </p>
          }
        />
        <div data-parallax className="relative aspect-[4/3] overflow-hidden rounded-[28px] bg-sand shadow-soft">
          <Image
            src={images["pantry-shelves"]}
            alt="Neatly organized pantry shelves"
            fill
            preload
            fetchPriority="high"
            placeholder="blur"
            sizes="(max-width: 1024px) 100vw, 520px"
            className="object-cover"
          />
        </div>
      </div>

      <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_1.1fr]">
        <section data-reveal aria-labelledby="why-heading" className="text-[18px] leading-relaxed text-ink">
          <h2 id="why-heading" className="mb-4 font-serif text-4xl leading-tight text-green">Why this site exists</h2>
          <p>
            Most organizing inspiration is photographed in big, bright houses with walk-in pantries. That&apos;s lovely to
            look at, but it doesn&apos;t help when your pantry is one cabinet and your &quot;drawer system&quot; is a single
            junk drawer.
          </p>
          <p className="mt-4">
            NestSorted focuses on the spaces most people actually have. The guides are practical and step-by-step: what
            to measure, how to group things, which kinds of storage tend to fit small spaces, and the mistakes worth
            skipping.
          </p>
          <p className="mt-4">
            Many readers find us through Pinterest, so every guide is designed to be easy to save and come back to when
            you&apos;re ready to tackle that cabinet.
          </p>
        </section>

        <section aria-labelledby="believe-heading">
          <h2 id="believe-heading" className="mb-4 font-serif text-4xl leading-tight text-green">What we believe</h2>
          <ul data-reveal-batch className="grid gap-4">
            {beliefs.map((b) => (
              <li key={b.title} className="flex gap-4 rounded-3xl border border-line bg-white p-5">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-green-soft text-green">
                  <CheckIcon size={18} />
                </span>
                <span>
                  <span className="block text-lg font-extrabold text-green">{b.title}</span>
                  <span className="text-muted">{b.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section aria-labelledby="choose-heading" className="mt-14">
        <p className="text-[13px] font-extrabold tracking-[0.18em] text-gold-text uppercase">Our promise</p>
        <h2 id="choose-heading" className="mt-2 font-serif text-4xl leading-tight text-green">
          How we choose picks
        </h2>
        <ol data-reveal-batch className="mt-7 grid gap-5 md:grid-cols-3">
          {[
            { num: "01", title: "Real demand", text: "Products people search for daily and buy on Amazon — not random listings." },
            { num: "02", title: "Honest notes", text: "What it is, who it suits, and what to know before you buy. No fake reviews." },
            { num: "03", title: "Clear links", text: "Every article has one clear Amazon button and a clear disclosure." },
          ].map((step) => (
            <li key={step.num} className="rounded-[20px] bg-green-soft p-7">
              <span className="font-serif text-4xl text-gold-text">{step.num}</span>
              <h3 className="mt-3 mb-1.5 text-xl font-extrabold text-green">{step.title}</h3>
              <p className="text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/articles" variant="primary">Browse the finds →</ButtonLink>
          <ButtonLink href="/contact" variant="outline">Say hello</ButtonLink>
        </div>
      </section>

      <section data-reveal className="mt-14 rounded-[32px] bg-gold-soft p-8 sm:p-12">
        <h2 className="font-serif text-3xl leading-tight text-green">About affiliate links</h2>
        <p className="mt-3 max-w-3xl text-[17px] leading-relaxed text-ink">
          Some posts link to products on Amazon. If you buy through one of those links, NestSorted
          may earn a small commission at no extra cost to you. {siteConfig.amazonDisclosure}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <ButtonLink href="/affiliate-disclosure" variant="primary">Read the full disclosure</ButtonLink>
          <ButtonLink href="/articles" variant="outline">Browse the guides</ButtonLink>
        </div>
      </section>
    </Container>
  );
}
