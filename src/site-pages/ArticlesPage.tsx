import { Suspense } from "react";
import { ArticlesExplorer } from "@/components/blog/ArticlesExplorer";
import { PinCard } from "@/components/blog/PinCard";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import { getAllPostMeta } from "@/lib/posts";
import { webPage } from "@/lib/schema";
import { absoluteUrl } from "@/lib/site";

export function ArticlesPage() {
  const posts = getAllPostMeta();

  return (
    <Container>
      <JsonLd
        data={webPage({
          type: "CollectionPage",
          path: "/articles",
          name: "Small-space organization articles",
          description:
            "Every NestSorted guide to small kitchen, pantry, drawer, under-sink, bathroom and renter-friendly organization.",
          crumbs: [
            { name: "Home", path: "/" },
            { name: "Articles", path: "/articles" },
          ],
          extra: {
            mainEntity: {
              "@type": "ItemList",
              numberOfItems: posts.length,
              itemListElement: posts.map((p, i) => ({
                "@type": "ListItem",
                position: i + 1,
                url: absoluteUrl(`/articles/${p.slug}`),
                name: p.title,
              })),
            },
          },
        })}
      />
      <PageHeader
        eyebrow="All guides"
        title="Small-space organization articles"
        intro="Every guide includes measuring tips, step-by-step instructions, common mistakes to avoid and a short FAQ. Search or pick a space to filter."
      />

      {/* The search reads the URL, so it renders after load. The fallback shows every guide so the page is never empty. */}
      <Suspense
        fallback={
          <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 xl:columns-4">
            {posts.map((post, i) => (
              <PinCard key={post.slug} post={post} index={i} headingLevel={2} priority={i === 0} />
            ))}
          </div>
        }
      >
        <ArticlesExplorer posts={posts} />
      </Suspense>
    </Container>
  );
}
