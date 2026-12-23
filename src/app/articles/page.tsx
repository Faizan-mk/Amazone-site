import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ArticlesPage } from "@/site-pages/ArticlesPage";

export const metadata: Metadata = pageMetadata({
  title: "All Articles — Daily Amazon Finds & Gift Guides",
  description:
    "Browse every NestSorted guide: daily Amazon finds for home and kitchen, beauty and fashion, party and gifts, gadgets and cozy living, with honest pros and cons.",
  path: "/articles",
});

export default function Page() {
  return <ArticlesPage />;
}
