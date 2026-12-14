import { Suspense } from "react";
import { ArticlesExplorer } from "@/components/blog/ArticlesExplorer";
import { PinCard } from "@/components/blog/PinCard";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { getAllPostMeta } from "@/lib/posts";

export function ArticlesPage() {
  const posts = getAllPostMeta();

  return (
    <Container>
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
              <PinCard key={post.slug} post={post} index={i} />
            ))}
          </div>
        }
      >
        <ArticlesExplorer posts={posts} />
      </Suspense>
    </Container>
  );
}
