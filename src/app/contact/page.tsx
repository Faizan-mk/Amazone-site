import type { Metadata } from "next";
import { images } from "@/assets/images";
import { pageMetadata } from "@/lib/seo";
import { ContactPage } from "@/site-pages/ContactPage";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us: Guide Ideas and Questions",
  description: "Get in touch with NestSorted through our Pinterest profile — suggest a guide idea or share your organized space.",
  path: "/contact",
  image: images["countertop-utensils"],
});

export default function Page() {
  return <ContactPage />;
}
