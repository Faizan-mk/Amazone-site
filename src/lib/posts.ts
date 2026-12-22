import "server-only";

import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { isCategorySlug, type CategorySlug } from "@/lib/categories";
import { isImageKey, type ImageKey } from "@/assets/images";

const POSTS_DIR = path.join(process.cwd(), "src", "content", "posts");

export type Faq = { question: string; answer: string };

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  excerpt: string;
  date: string;
  updated?: string;
  category: CategorySlug;
  image: ImageKey;
  imageAlt: string;
  featured: boolean;
  readingMinutes: number;
  faqs: Faq[];
  /** Optional: slugs to show first under "Keep sorting" instead of the automatic picks. */
  related?: string[];
  /** First Amazon affiliate link from the article's ProductPick, for card buttons. */
  amazonHref?: string;
};

export type Post = PostMeta & { body: string };

function fail(file: string, message: string): never {
  throw new Error(`[posts] ${file}: ${message}`);
}

function readPostFile(fileName: string): Post {
  const file = path.join(POSTS_DIR, fileName);
  const raw = fs.readFileSync(file, "utf8");
  const { data, content } = matter(raw);
  const slug = fileName.replace(/\.mdx$/, "");

  for (const key of ["title", "description", "date", "category", "image", "imageAlt"]) {
    if (!data[key]) fail(fileName, `missing "${key}" in frontmatter`);
  }
  if (!isCategorySlug(data.category)) fail(fileName, `unknown category "${data.category}"`);
  if (!isImageKey(data.image)) fail(fileName, `unknown image "${data.image}" (see src/assets/images/index.ts)`);

  const words = content.split(/\s+/).filter(Boolean).length;

  return {
    slug,
    title: String(data.title),
    description: String(data.description),
    excerpt: String(data.excerpt ?? data.description),
    date: new Date(data.date).toISOString(),
    updated: data.updated ? new Date(data.updated).toISOString() : undefined,
    category: data.category,
    image: data.image,
    imageAlt: String(data.imageAlt),
    featured: Boolean(data.featured),
    readingMinutes: Math.max(1, Math.round(words / 220)),
    faqs: Array.isArray(data.faqs) ? (data.faqs as Faq[]) : [],
    related: Array.isArray(data.related) ? data.related.map(String) : undefined,
    body: content,
  };
}

let cache: Post[] | null = null;

/** All posts, newest first. */
export function getAllPosts(): Post[] {
  if (cache) return cache;
  const files = fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith(".mdx"));
  cache = files.map(readPostFile).sort((a, b) => (a.date < b.date ? 1 : -1));
  return cache;
}

/** Post data without the article body — safe to pass to client components. */
export function getAllPostMeta(): PostMeta[] {
  return getAllPosts().map((post) => {
    const meta: PostMeta & { body?: string } = { ...post };
    delete meta.body;
    const pick = post.body.match(/<ProductPick[\s\S]*?href="([^"]+)"/);
    if (pick) meta.amazonHref = pick[1];
    return meta;
  });
}

export function getPostBySlug(slug: string): Post | undefined {
  return getAllPosts().find((p) => p.slug === slug);
}

export function getFeaturedPosts(limit = 3): PostMeta[] {
  return getAllPostMeta().filter((p) => p.featured).slice(0, limit);
}

/** Posts listed in the post's own `related` field first, then same-category posts, then the newest others. */
export function getRelatedPosts(slug: string, limit = 3): PostMeta[] {
  const all = getAllPostMeta();
  const current = all.find((p) => p.slug === slug);
  const others = all.filter((p) => p.slug !== slug);
  if (!current) return others.slice(0, limit);
  const same = others.filter((p) => p.category === current.category);
  const rest = others.filter((p) => p.category !== current.category);
  const automatic = [...same, ...rest];
  const picked = (current.related ?? []).flatMap((s) => others.find((p) => p.slug === s) ?? []);
  return [...picked, ...automatic.filter((p) => !picked.includes(p))].slice(0, limit);
}
