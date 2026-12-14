import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ArticlesPage } from "@/site-pages/ArticlesPage";

export const metadata: Metadata = pageMetadata({
  title: "All Articles — Small-Space Organization Guides",
  description:
    "Browse every NestSorted guide: small kitchen organization, pantry door storage, drawers, under-sink cabinets, bathrooms and renter-friendly storage ideas.",
  path: "/articles",
});

export default function Page() {
  return <ArticlesPage />;
}
