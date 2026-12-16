import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PrivacyPolicyPage } from "@/site-pages/PrivacyPolicyPage";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy: Cookies and Third Parties",
  description:
    "How NestSorted handles your privacy: a static site with no accounts or forms, plus how third parties like Pinterest and Amazon may use cookies.",
  path: "/privacy-policy",
});

export default function Page() {
  return <PrivacyPolicyPage />;
}
