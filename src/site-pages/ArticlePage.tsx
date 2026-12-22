import Image from "next/image";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getImage, getImagePosition } from "@/assets/images";
import { FaqList } from "@/components/blog/FaqList";
import { Masonry } from "@/components/blog/Masonry";
import { PinCard, pinCardWeight } from "@/components/blog/PinCard";
import { SaveToPinterest } from "@/components/blog/SaveToPinterest";
import { ClockIcon, PinterestIcon } from "@/components/icons/Icons";
import { mdxComponents } from "@/components/mdx/mdx-components";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { categoryLabel } from "@/lib/categories";
import { getRelatedPosts, type Post } from "@/lib/posts";
import { breadcrumbs, ids } from "@/lib/schema";
import { absoluteUrl, siteConfig } from "@/lib/site";

const dateFormat = new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

export function ArticlePage({ post }: { post: Post }) {
  const img = getImage(post.image);
  const portrait = img.height > img.width;
  const url = absoluteUrl(`/articles/${post.slug}`);
  const imageUrl = absoluteUrl(img.src);
  const related = getRelatedPosts(post.slug, 3);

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
            <p className="mt-4 text-[19px] leading-relaxed text-muted">{post.excerpt}</p>
            <div data-intro className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm font-bold text-muted">
              <span className="rounded-full bg-green-soft px-3 py-1 text-green">{categoryLabel(post.category)}</span>
              <time dateTime={post.date}>{dateFormat.format(new Date(post.date))}</time>
              <span className="inline-flex items-center gap-1.5">
                <ClockIcon size={16} /> {post.readingMinutes} min read
              </span>
              <SaveToPinterest url={url} media={imageUrl} description={post.title} label="Save to Pinterest" className="ml-auto" />
            </div>
          </header>
        </Container>

        <Container className={portrait ? "max-w-[600px]" : "max-w-5xl"}>
          <div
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
        </Container>

        <Container narrow>
          <p className="mt-8 rounded-2xl border border-line bg-white px-5 py-4 text-[15px] text-muted">
            NestSorted shares organizing ideas, not product tests. Product links in this post are affiliate links.{" "}
            <Link href="/affiliate-disclosure" className="font-bold text-green underline decoration-gold underline-offset-4">
              Read our disclosure
            </Link>
            .
          </p>

          <div className="article-body mt-10">
            <MDXRemote source={post.body} components={mdxComponents} />
          </div>

          <FaqList faqs={post.faqs} />

          <div data-reveal className="mt-14 flex flex-col items-start gap-5 rounded-3xl bg-green p-8 text-cream sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-serif text-3xl leading-tight">Saving this for later?</p>
              <p className="mt-1 text-[#cfddcf]">Pin it to your board, then follow us for one new small-space idea each week.</p>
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
              Keep sorting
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
    </>
  );
}
