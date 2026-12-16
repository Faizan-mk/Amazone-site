import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getImage } from "@/assets/images";
import { getAllPosts, getPostBySlug } from "@/lib/posts";
import { fitsWithSuffix, pageMetadata } from "@/lib/seo";
import { ArticlePage } from "@/site-pages/ArticlePage";

// Only the posts that exist at build time are valid; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps<"/articles/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return pageMetadata({
    title: post.title,
    // Long titles drop the " | NestSorted" suffix so the keyword-rich part isn't cut off in results.
    absoluteTitle: !fitsWithSuffix(post.title),
    description: post.description,
    path: `/articles/${post.slug}`,
    image: getImage(post.image),
    imageAlt: post.imageAlt,
    type: "article",
    publishedTime: post.date,
    modifiedTime: post.updated ?? post.date,
  });
}

export default async function Page({ params }: PageProps<"/articles/[slug]">) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();
  return <ArticlePage post={post} />;
}
