import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { AffiliateDisclosurePage } from "@/site-pages/AffiliateDisclosurePage";

export const metadata: Metadata = pageMetadata({
  title: "Affiliate Disclosure: Amazon Associates Links",
  description:
    "NestSorted's affiliate disclosure: how Amazon Associates links work on this site, and our promise of no fake reviews or invented testing claims.",
  path: "/affiliate-disclosure",
});

export default function Page() {
  return <AffiliateDisclosurePage />;
}
