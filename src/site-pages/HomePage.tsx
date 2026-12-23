import Image from "next/image";
import Link from "next/link";
import { getImage } from "@/assets/images";
import { PinCard } from "@/components/blog/PinCard";
import { SavedAndRecent } from "@/components/blog/SavedFinds";
import { CategoryStrip } from "@/components/home/CategoryStrip";
import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { PinterestCta } from "@/components/home/PinterestCta";
import { StartHere } from "@/components/home/StartHere";
import { JsonLd } from "@/components/seo/JsonLd";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { categories, categorySlugs } from "@/lib/categories";
import { getAllPostMeta, getFeaturedPosts, type PostMeta } from "@/lib/posts";
import { webPage } from "@/lib/schema";
import { siteConfig } from "@/lib/site";

const INSTAGRAM_URL = "https://www.instagram.com/nestsortedfinds/";

function SectionHead({ label, title, sub }: { label: string; title: string; sub: string }) {
  return (
    <div data-reveal className="mb-7 text-center lg:text-left">
      <p className="text-[13px] font-extrabold tracking-[0.18em] text-gold-text uppercase">{label}</p>
      <h2 className="mt-2 font-serif text-[clamp(2.1rem,4vw,2.9rem)] leading-[1.05] text-green">{title}</h2>
      <p className="mx-auto mt-2 max-w-xl text-muted lg:mx-0">{sub}</p>
    </div>
  );
}

function CardGrid({ posts, startIndex = 0 }: { posts: PostMeta[]; startIndex?: number }) {
  return (
    <div data-reveal-batch className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {posts.map((post, i) => (
        <PinCard key={post.slug} post={post} index={startIndex + i} showExcerpt />
      ))}
    </div>
  );
}

const marqueeItems = [
  "✨ Daily Amazon finds",
  "🏠 Home",
  "🍳 Kitchen",
  "💄 Beauty",
  "👗 Fashion",
  "🎉 Party",
  "🎁 Gifts",
  "🔌 Gadgets",
];

const seasonal = [
  { label: "🎉 New Year party finds", href: "/articles?q=new+year", image: "sequin-party-dress-new-year" },
  { label: "🎄 Christmas cozy finds", href: "/articles?q=christmas", image: "pre-lit-christmas-tree" },
  { label: "🎁 Gift ideas", href: "/articles?q=gift", image: "perfume-mist-new-year" },
  { label: "🛋️ Cozy winter home", href: "/articles?category=cozy-finds", image: "galaxy-star-projector-bedroom" },
] as const;

const homeFaqs = [
  {
    q: "How do I buy a product I see here?",
    a: "Open the article and tap “Check price on Amazon”. You buy directly on Amazon, with Amazon's delivery and returns.",
  },
  {
    q: "Does it cost me extra?",
    a: "No. The price is exactly the same for you. Amazon pays us a small commission, which keeps NestSorted running.",
  },
  {
    q: "How often are new finds added?",
    a: "Every day. We follow what people are searching for and buying, plus upcoming events and seasons.",
  },
  {
    q: "Which countries can order?",
    a: "Amazon delivers in the US, UK, Canada and many more countries. Check delivery options on the Amazon page.",
  },
];

export function HomePage() {
  const posts = getAllPostMeta();
  const featured = getFeaturedPosts(4);
  const trending = posts.slice(0, 4);
  const latest = posts.slice(4, 12);
  const instagramPicks = posts.slice(0, 6);
  const categoryTiles = categorySlugs
    .map((slug) => ({ slug, post: posts.find((p) => p.category === slug) }))
    .filter((t): t is { slug: (typeof categorySlugs)[number]; post: PostMeta } => Boolean(t.post));

  return (
    <Container>
      <JsonLd
        data={webPage({
          type: "WebPage",
          path: "/",
          name: `${siteConfig.name}: Small Kitchen & Home Organization Ideas`,
          description: siteConfig.description,
        })}
      />

      <Hero
        guideCount={posts.length}
        searchIndex={posts.map((p) => ({
          slug: p.slug,
          title: p.title,
          description: p.description,
          categoryLabel: categories[p.category].label,
          imageSrc: getImage(p.image).src,
        }))}
      />
      <CategoryStrip />

      {/* Marquee strip */}
      <div aria-hidden="true" className="marquee -mx-5 bg-green py-3 text-white">
        <div className="marquee-track font-extrabold whitespace-nowrap">
          {[0, 1].map((copy) => (
            <span key={copy} className="pr-2">
              {marqueeItems.map((item) => (
                <span key={item} className="mx-5">
                  {item} <span className="text-gold-2">•</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <SavedAndRecent />

      {/* Trending / today's picks */}
      <section aria-labelledby="trending-heading" className="py-14">
        <div id="trending-heading">
          <SectionHead
            label="Trending now"
            title="Today's picks people are buying"
            sub="The most-searched, most-bought finds right now — updated daily."
          />
        </div>
        <CardGrid posts={trending} />
      </section>

      {/* Editor's picks */}
      {featured.length > 0 && (
        <section aria-labelledby="editors-heading" className="py-6">
          <div id="editors-heading">
            <SectionHead
              label="Editor's picks"
              title="Start with these favourites"
              sub="Hand-picked finds we keep coming back to."
            />
          </div>
          <CardGrid posts={featured} startIndex={4} />
        </section>
      )}

      <StartHere />

      {/* Latest articles */}
      <section aria-labelledby="latest-heading" className="py-14">
        <div id="latest-heading">
          <SectionHead
            label="Fresh on the blog"
            title="Latest articles"
            sub="New picks, honest notes, and the Amazon link in every post."
          />
        </div>
        <CardGrid posts={latest} startIndex={8} />
        <div data-reveal className="mt-4 text-center">
          <ButtonLink href="/articles" variant="outline">
            View all articles →
          </ButtonLink>
        </div>
      </section>

      {/* Seasonal & gift guides */}
      <section aria-labelledby="seasonal-heading" className="py-6">
        <div id="seasonal-heading">
          <SectionHead
            label="Shop by occasion"
            title="Seasonal & gift guides"
            sub="Planning ahead? Finds for the next event, season and gift list."
          />
        </div>
        <div data-reveal-batch className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {seasonal.map((s) => (
            <Link
              key={s.label}
              href={s.href}
              className="ns-tile group relative block overflow-hidden rounded-[20px] bg-sand"
            >
              <span className="relative block aspect-[9/16]">
                <Image
                  src={getImage(s.image)}
                  alt={`${s.label} — seasonal Amazon finds guide`}
                  fill
                  placeholder="blur"
                  sizes="(max-width: 1024px) 45vw, 280px"
                  className="object-cover"
                />
              </span>
              <span className="ns-tile-label absolute bottom-3.5 left-3.5 max-w-[calc(100%-1.75rem)] rounded-full bg-white px-4 py-2 text-sm leading-tight font-extrabold text-ink shadow">
                {s.label}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Shop by category (bento) */}
      <section aria-labelledby="categories-heading" className="py-14">
        <div id="categories-heading">
          <SectionHead
            label="Browse by mood"
            title="Shop by category"
            sub="Whatever you are looking for, there is a pick for it."
          />
        </div>
        <div data-reveal-batch className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {categoryTiles.map(({ slug, post }, i) => (
            <Link
              key={slug}
              href={`/articles?category=${slug}`}
              className={`ns-tile group relative block overflow-hidden rounded-[20px] bg-sand ${
                i === 0 ? "col-span-2 row-span-2" : ""
              }`}
            >
              <span className={`relative block ${i === 0 ? "aspect-[9/16] lg:aspect-auto lg:h-full" : "aspect-[9/16]"}`}>
                <Image
                  src={getImage(post.image)}
                  alt={`${categories[slug].label} Amazon finds — ${post.title}`}
                  fill
                  placeholder="blur"
                  sizes="(max-width: 1024px) 45vw, 300px"
                  className="object-cover"
                />
              </span>
              <span className="ns-tile-label absolute bottom-3.5 left-3.5 max-w-[calc(100%-1.75rem)] rounded-full bg-white px-4 py-2 text-sm leading-tight font-extrabold text-ink shadow">
                {categories[slug].label}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <HowItWorks />

      {/* Instagram */}
      <section aria-labelledby="instagram-heading" className="py-6">
        <div id="instagram-heading">
          <SectionHead
            label="Follow along"
            title="@nestsortedfinds on Instagram"
            sub="A new find every single day — tap a picture to see the pick."
          />
        </div>
        <div data-reveal-batch className="grid grid-cols-3 gap-3.5 lg:grid-cols-6">
          {instagramPicks.map((post) => (
            <Link
              key={post.slug}
              href={`/articles/${post.slug}`}
              aria-label={post.title}
              className="ns-tile relative block overflow-hidden rounded-[20px] bg-sand"
            >
              <span className="relative block aspect-[9/16]">
                <Image
                  src={getImage(post.image)}
                  alt={post.imageAlt}
                  fill
                  placeholder="blur"
                  sizes="(max-width: 1024px) 30vw, 190px"
                  className="object-cover"
                />
              </span>
            </Link>
          ))}
        </div>
        <div data-reveal className="mt-6 text-center">
          <ButtonLink href={INSTAGRAM_URL} variant="outline" external>
            Follow on Instagram
          </ButtonLink>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="home-faq-heading" className="py-14">
        <div id="home-faq-heading">
          <SectionHead label="Good questions" title="Frequently asked questions" sub="" />
        </div>
        <div data-reveal-batch className="grid gap-3">
          {homeFaqs.map((f) => (
            <details key={f.q} className="ns-faq rounded-2xl bg-white px-6 py-5 shadow-[0_6px_18px_rgb(0_0_0/0.07)]">
              <summary className="min-h-8 cursor-pointer text-lg font-extrabold text-ink">{f.q}</summary>
              <p className="mt-2 leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Disclosure */}
      <section aria-label="Affiliate disclosure" className="pb-6">
        <div data-reveal className="rounded-2xl border-l-[5px] border-gold bg-green-soft px-6 py-5 text-ink">
          <strong>Affiliate disclosure:</strong> {siteConfig.amazonDisclosure} Prices and availability are accurate
          as of the date/time indicated and are subject to change.{" "}
          <Link href="/affiliate-disclosure" className="font-extrabold text-green underline decoration-gold underline-offset-4">
            Read the full disclosure
          </Link>
          .
        </div>
      </section>

      <PinterestCta />
    </Container>
  );
}
