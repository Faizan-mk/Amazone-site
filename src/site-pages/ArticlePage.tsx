import Image from "next/image";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getImage, getImagePosition } from "@/assets/images";
import { FaqList } from "@/components/blog/FaqList";
import { Masonry } from "@/components/blog/Masonry";
import { PinCard, pinCardWeight } from "@/components/blog/PinCard";
import { ReadingProgress } from "@/components/blog/ReadingProgress";
import { RecentTracker } from "@/components/blog/SavedFinds";
import { SaveToPinterest } from "@/components/blog/SaveToPinterest";
import { CopyLinkButton } from "@/components/blog/ShareButtons";
import { StickyBuyBar } from "@/components/blog/StickyBuyBar";
import { ClockIcon, PinterestIcon } from "@/components/icons/Icons";
import { mdxComponents } from "@/components/mdx/mdx-components";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { categories, categoryLabel, categorySlugs } from "@/lib/categories";
import { getAllPostMeta, getRelatedPosts, type Post } from "@/lib/posts";
import { breadcrumbs, ids } from "@/lib/schema";
import { absoluteUrl, siteConfig } from "@/lib/site";

const dateFormat = new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

export function ArticlePage({ post }: { post: Post }) {
  const img = getImage(post.image);
  const portrait = img.height > img.width;
  const url = absoluteUrl(`/articles/${post.slug}`);
  const imageUrl = absoluteUrl(img.src);
  const related = getRelatedPosts(post.slug, 3);
  const allPosts = getAllPostMeta();
  const postIndex = allPosts.findIndex((p) => p.slug === post.slug);
  const newerPost = postIndex > 0 ? allPosts[postIndex - 1] : undefined;
  const olderPost = postIndex >= 0 && postIndex < allPosts.length - 1 ? allPosts[postIndex + 1] : undefined;
  // Table of contents from the article's own ## headings (ids match mdx-components slugify).
  const toc = [...post.body.matchAll(/^##\s+(.+)$/gm)].map((m) => {
    const text = m[1].replace(/[*_`]/g, "").trim();
    return { text, id: text.toLowerCase().replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-") };
  });
  // First "Our pick" product in the article, for the sticky mobile buy bar.
  const pickMatch = post.body.match(/<ProductPick[\s\S]*?name="([^"]+)"[\s\S]*?href="([^"]+)"/);
  const firstPick = pickMatch ? { name: pickMatch[1], href: pickMatch[2] } : undefined;

  const wordCount = post.body.split(/\s+/).filter(Boolean).length;

  // BlogPosting + breadcrumb (+ FAQ when the post has one), linked to the sitewide Organization and WebSite.
  // The author is the NestSorted organization: no individual author is named on the site.
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: post.title,
        description: post.description,
        url,
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        image: {
          "@type": "ImageObject",
          url: imageUrl,
          width: img.width,
          height: img.height,
          caption: post.imageAlt,
        },
        datePublished: post.date,
        dateModified: post.updated ?? post.date,
        articleSection: categoryLabel(post.category),
        wordCount,
        inLanguage: siteConfig.language,
        isPartOf: { "@id": ids.website },
        author: { "@id": ids.organization },
        publisher: { "@id": ids.organization },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      breadcrumbs([
        { name: "Home", path: "/" },
        { name: "Articles", path: "/articles" },
        { name: post.title, path: `/articles/${post.slug}` },
      ]),
      ...(post.faqs.length
        ? [
            {
              "@type": "FAQPage",
              "@id": `${url}#faq`,
              mainEntity: post.faqs.map((f) => ({
                "@type": "Question",
                name: f.question,
                acceptedAnswer: { "@type": "Answer", text: f.answer },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <>
      <JsonLd data={structuredData} />
      <ReadingProgress />
      <RecentTracker find={{ slug: post.slug, title: post.title, imageSrc: img.src }} />
      <article>
        <Container narrow>
          <nav data-intro aria-label="Breadcrumb" className="pt-10 text-sm font-bold text-muted">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link href="/" className="hover:text-green hover:underline">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/articles" className="hover:text-green hover:underline">Articles</Link></li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href={`/articles?category=${post.category}`} className="hover:text-green hover:underline">
                  {categoryLabel(post.category)}
                </Link>
              </li>
            </ol>
          </nav>

          <header className="pt-6 pb-8">
            <h1 className="font-serif text-[clamp(2.4rem,5.5vw,3.75rem)] leading-[1.05] text-green">{post.title}</h1>
            <p data-intro className="mt-4 text-[19px] leading-relaxed text-muted">{post.excerpt}</p>
            <div data-intro className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3 text-sm font-bold text-muted">
              <span className="grid size-12 place-items-center rounded-full bg-green font-extrabold text-white" aria-hidden="true">
                NS
              </span>
              <span>
                <span className="block text-ink">NestSorted Team</span>
                <time dateTime={post.updated ?? post.date}>
                  {post.updated ? "Updated " : ""}
                  {dateFormat.format(new Date(post.updated ?? post.date))}
                </time>{" "}
                ·{" "}
                <span className="inline-flex items-center gap-1">
                  <ClockIcon size={15} /> {post.readingMinutes} min read
                </span>
              </span>
              <span className="rounded-full bg-green-soft px-3 py-1 text-green">{categoryLabel(post.category)}</span>
            </div>
            <div data-intro className="mt-5 flex flex-wrap gap-2.5">
              <SaveToPinterest url={url} media={imageUrl} description={post.title} label="📌 Pin it" />
              <a
                href="https://www.instagram.com/nestsortedfinds/"
                target="_blank"
                rel="noopener noreferrer"
                className="ns-btn inline-flex min-h-11 items-center gap-1.5 rounded-full border-2 border-gold px-4 text-sm font-extrabold text-ink hover:bg-gold-soft"
              >
                📷 Instagram
              </a>
              <CopyLinkButton url={url} />
            </div>
          </header>
        </Container>

        <Container className={portrait ? "max-w-[600px]" : "max-w-5xl"}>
          <div
            data-intro
            className={`relative overflow-hidden rounded-[28px] bg-sand shadow-soft ${
              portrait ? "mx-auto aspect-[9/16] w-full" : "aspect-[16/10]"
            }`}
          >
            <Image
              src={img}
              alt={post.imageAlt}
              fill
              preload
              fetchPriority="high"
              placeholder="blur"
              sizes={portrait ? "(max-width: 640px) 92vw, 560px" : "(max-width: 1024px) 100vw, 984px"}
              className="object-cover"
              style={{ objectPosition: getImagePosition(post.image) }}
            />
          </div>
          {firstPick && (
            <div data-intro className="mx-auto mt-4 w-full">
              <a
                href={firstPick.href}
                target="_blank"
                rel="sponsored nofollow noopener"
                aria-label={`Check price on Amazon: ${firstPick.name}`}
                className="ns-btn flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-green px-6 text-lg font-extrabold text-white shadow-soft hover:bg-green-2"
              >
                Check price on Amazon →
              </a>
              <p className="mt-2 text-center text-xs text-muted">
                Paid link. {siteConfig.amazonDisclosure} Prices and availability can change.
              </p>
            </div>
          )}
        </Container>

        <Container narrow>
          <p data-reveal className="mt-8 rounded-2xl border-l-[5px] border-gold bg-green-soft px-5 py-4 text-[15px] text-ink">
            Paid link. {siteConfig.amazonDisclosure} Product links in this post are affiliate links.{" "}
            <Link href="/affiliate-disclosure" className="font-bold text-green underline decoration-gold underline-offset-4">
              Read our disclosure
            </Link>
            .
          </p>

          <aside data-reveal="zoom" aria-label="At a glance" className="mt-6 rounded-[20px] bg-white p-6 shadow-[0_10px_28px_rgb(0_0_0/0.08)]">
            <p className="text-[13px] font-extrabold tracking-[0.18em] text-gold-text uppercase">⚡ At a glance</p>
            <p className="mt-2 text-[17px] leading-relaxed text-ink">{post.excerpt}</p>
            <p className="mt-3 text-sm font-bold text-muted">
              {categoryLabel(post.category)} · {post.readingMinutes} min read · Prices and availability can change —
              check the current price on Amazon.
            </p>
          </aside>

          {toc.length > 1 && (
            <nav data-reveal aria-label="In this article" className="mt-6 rounded-[20px] border border-line bg-white p-6">
              <p className="text-[13px] font-extrabold tracking-[0.18em] text-gold-text uppercase">In this article</p>
              <ol className="mt-3 grid gap-2 font-bold">
                {toc.map((h, i) => (
                  <li key={h.id}>
                    <a href={`#${h.id}`} className="text-ink hover:text-green hover:underline">
                      <span className="text-gold-text">{i + 1}.</span> {h.text}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          <div className="article-body mt-10">
            <MDXRemote source={post.body} components={mdxComponents} />
          </div>

          <FaqList faqs={post.faqs} />

          {related.length > 0 && (
            <section data-reveal aria-labelledby="compare-heading" className="mt-14">
              <h2 id="compare-heading" className="font-serif text-[clamp(1.75rem,3vw,2.25rem)] leading-tight text-green">
                Compare similar finds
              </h2>
              <div className="mt-5 overflow-x-auto rounded-[20px] border border-line bg-white">
                <table className="w-full min-w-[520px] text-left text-[15px]">
                  <thead>
                    <tr className="border-b border-line text-sm tracking-wide text-muted uppercase">
                      <th scope="col" className="px-5 py-3.5">Find</th>
                      <th scope="col" className="px-5 py-3.5">Category</th>
                      <th scope="col" className="px-5 py-3.5">Read</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-line bg-green-soft font-bold">
                      <td className="px-5 py-3.5 text-ink">{post.title} (this pick)</td>
                      <td className="px-5 py-3.5">{categoryLabel(post.category)}</td>
                      <td className="px-5 py-3.5">{post.readingMinutes} min</td>
                    </tr>
                    {related.map((r) => (
                      <tr key={r.slug} className="border-b border-line last:border-0">
                        <td className="px-5 py-3.5">
                          <Link href={`/articles/${r.slug}`} className="font-bold text-ink hover:text-green hover:underline">
                            {r.title}
                          </Link>
                        </td>
                        <td className="px-5 py-3.5">{categoryLabel(r.category)}</td>
                        <td className="px-5 py-3.5">{r.readingMinutes} min</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          <aside data-reveal="left" aria-label="About NestSorted" className="mt-14 flex flex-col gap-4 rounded-[20px] bg-green-soft p-7 sm:flex-row sm:items-center">
            <span className="grid size-16 shrink-0 place-items-center rounded-full bg-green text-xl font-extrabold text-white" aria-hidden="true">
              NS
            </span>
            <div>
              <p className="font-serif text-2xl text-green">NestSorted Team</p>
              <p className="mt-1 leading-relaxed text-muted">
                We track what people search for and buy every day, then share one honest pick at a time. No fake
                reviews, no invented testing.{" "}
                <Link href="/about" className="font-extrabold text-green underline decoration-gold underline-offset-4">
                  How we choose picks
                </Link>
              </p>
            </div>
          </aside>

          <nav data-reveal aria-label="More categories" className="mt-10">
            <p className="text-[13px] font-extrabold tracking-[0.18em] text-gold-text uppercase">More to explore</p>
            <div data-reveal-batch className="mt-3 flex flex-wrap gap-2.5">
              {categorySlugs.map((slug) => (
                <Link
                  key={slug}
                  href={`/articles?category=${slug}`}
                  className="ns-chip inline-flex min-h-11 items-center rounded-full bg-green-soft px-4 text-sm font-extrabold text-ink hover:bg-green hover:text-white"
                >
                  More {categories[slug].label} finds
                </Link>
              ))}
            </div>
          </nav>

          {(newerPost || olderPost) && (
            <nav data-reveal-batch aria-label="More articles" className="mt-10 grid gap-4 sm:grid-cols-2">
              {olderPost ? (
                <Link href={`/articles/${olderPost.slug}`} className="ns-card rounded-[20px] bg-white p-6 shadow-[0_6px_18px_rgb(0_0_0/0.07)]">
                  <span className="text-sm font-extrabold text-gold-text">← Previous find</span>
                  <span className="mt-1.5 block font-serif text-xl leading-snug text-green">{olderPost.title}</span>
                </Link>
              ) : (
                <span />
              )}
              {newerPost && (
                <Link href={`/articles/${newerPost.slug}`} className="ns-card rounded-[20px] bg-white p-6 text-right shadow-[0_6px_18px_rgb(0_0_0/0.07)]">
                  <span className="text-sm font-extrabold text-gold-text">Next find →</span>
                  <span className="mt-1.5 block font-serif text-xl leading-snug text-green">{newerPost.title}</span>
                </Link>
              )}
            </nav>
          )}

          <div data-reveal="zoom" className="mt-14 flex flex-col items-start gap-5 rounded-3xl bg-green p-8 text-cream sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-serif text-3xl leading-tight">Saving this for later?</p>
              <p className="mt-1 text-[#cfddcf]">Pin it to your board, then follow us for a new find every day.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <SaveToPinterest url={url} media={imageUrl} description={post.title} label="Save this guide" />
              <a
                href={siteConfig.pinterestUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-2 rounded-full bg-gold px-4 text-sm font-extrabold text-green hover:bg-gold-2"
              >
                <PinterestIcon size={14} /> Follow
              </a>
            </div>
          </div>
        </Container>
      </article>

      {related.length > 0 && (
        <Container className="pt-16">
          <section aria-labelledby="related-heading">
            <h2 data-reveal id="related-heading" className="mb-7 font-serif text-[clamp(2rem,4vw,2.6rem)] leading-tight text-green">
              Related finds you may like
            </h2>
            <Masonry
              maxColumns={3}
              items={related.map((p, i) => ({
                key: p.slug,
                weight: pinCardWeight(i + 1, false),
                node: <PinCard post={p} index={i + 1} showExcerpt={false} />,
              }))}
            />
          </section>
        </Container>
      )}
      {firstPick && (
        <StickyBuyBar
          name={firstPick.name}
          href={firstPick.href}
          pageUrl={url}
          imageUrl={imageUrl}
          title={post.title}
        />
      )}
    </>
  );
}
