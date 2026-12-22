import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { HomePage } from "@/site-pages/HomePage";

export const metadata: Metadata = {
  ...pageMetadata({
    title: `${siteConfig.name} — Daily Amazon Finds, Gifts & Everyday Products`,
    description: siteConfig.description,
    path: "/",
  }),
  // Absolute title so the homepage doesn't get the "| NestSorted" suffix twice.
  title: { absolute: `${siteConfig.name} — Daily Amazon Finds, Gifts & Everyday Products` },
};

export default function Page() {
  return <HomePage />;
}
