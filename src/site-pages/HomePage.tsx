import { PostMasonry } from "@/components/blog/PostMasonry";
import { CategoryStrip } from "@/components/home/CategoryStrip";
import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { PinterestCta } from "@/components/home/PinterestCta";
import { StartHere } from "@/components/home/StartHere";
import { JsonLd } from "@/components/seo/JsonLd";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { getAllPostMeta, getFeaturedPosts } from "@/lib/posts";
import { absoluteUrl, siteConfig } from "@/lib/site";

export function HomePage() {
  const posts = getAllPostMeta();
  const featured = getFeaturedPosts(3);
  // Featured guides first, then the rest, newest first.
  const ordered = [...featured, ...posts.filter((p) => !featured.some((f) => f.slug === p.slug))];

  return (
    <Container>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: siteConfig.name,
          url: siteConfig.url,
          description: siteConfig.description,
          potentialAction: {
            "@type": "SearchAction",
            target: `${absoluteUrl("/articles")}?q={search_term_string}`,
            "query-input": "required name=search_term_string",
          },
          publisher: { "@type": "Organization", name: siteConfig.name, sameAs: [siteConfig.pinterestUrl] },
        }}
      />

      <Hero guideCount={posts.length} />
      <CategoryStrip />
      <StartHere />

      <section aria-labelledby="guides-heading" className="pt-4 pb-14">
        <PostMasonry
          posts={ordered}
          filterCategories={["kitchen", "pantry", "drawers"]}
          heading={
            <div>
              <h2 id="guides-heading" className="font-serif text-[clamp(2.1rem,4vw,2.9rem)] leading-[1.05] text-green">
                Featured guides &amp; latest articles
              </h2>
              <p className="mt-2 text-muted">Measured, practical, and easy to pin for later.</p>
            </div>
          }
        />
        <div className="text-center">
          <ButtonLink href="/articles" variant="outline">
            Browse all articles
          </ButtonLink>
        </div>
      </section>

      <HowItWorks />
      <PinterestCta />
    </Container>
  );
}
