import { categories, categorySlugs } from "@/lib/categories";
import { getAllPostMeta } from "@/lib/posts";
import { absoluteUrl, footerNav, siteConfig } from "@/lib/site";

// Generated once at build time and served as a static file.
export const dynamic = "force-static";

/**
 * /llms.txt: a plain Markdown map of the site for AI assistants and answer engines
 * (format: https://llmstxt.org). Built from the posts at build time, so it stays current.
 */
export function GET() {
  const posts = getAllPostMeta();

  const sections = categorySlugs
    .map((slug) => {
      const inCategory = posts.filter((p) => p.category === slug);
      if (inCategory.length === 0) return "";
      const lines = inCategory.map((p) => `- [${p.title}](${absoluteUrl(`/articles/${p.slug}`)}): ${p.description}`);
      return `## ${categories[slug].label}\n\n${lines.join("\n")}`;
    })
    .filter(Boolean);

  const body = [
    `# ${siteConfig.name}`,
    `> ${siteConfig.description}`,
    "NestSorted is an independent blog. Guides describe types of products and what to measure or look for; they are not hands-on product tests. Some product links are Amazon affiliate links.",
    ...sections,
    `## About this site\n\n${footerNav.map((l) => `- [${l.label}](${absoluteUrl(l.href)})`).join("\n")}\n- [All articles](${absoluteUrl("/articles")})\n- [RSS feed](${absoluteUrl("/feed.xml")})`,
  ].join("\n\n");

  return new Response(`${body}\n`, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
