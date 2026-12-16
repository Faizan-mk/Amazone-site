import { categoryLabel } from "@/lib/categories";
import { getAllPostMeta } from "@/lib/posts";
import { absoluteUrl, siteConfig } from "@/lib/site";

// Generated once at build time and served as a static file.
export const dynamic = "force-static";

function xml(text: string): string {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/** RSS 2.0 feed of every guide, newest first. Built at build time. */
export function GET() {
  const posts = getAllPostMeta();
  const lastBuild = new Date(posts[0]?.updated ?? posts[0]?.date ?? Date.now()).toUTCString();

  const items = posts
    .map((p) => {
      const url = absoluteUrl(`/articles/${p.slug}`);
      return `    <item>
      <title>${xml(p.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${xml(p.description)}</description>
      <category>${xml(categoryLabel(p.category))}</category>
      <pubDate>${new Date(p.date).toUTCString()}</pubDate>
    </item>`;
    })
    .join("\n");

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${xml(siteConfig.name)}</title>
    <link>${absoluteUrl("/")}</link>
    <description>${xml(siteConfig.description)}</description>
    <language>${siteConfig.language.toLowerCase()}</language>
    <lastBuildDate>${lastBuild}</lastBuildDate>
    <atom:link href="${absoluteUrl("/feed.xml")}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

  return new Response(body, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
