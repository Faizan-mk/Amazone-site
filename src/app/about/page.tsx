import type { Metadata } from "next";
import { images } from "@/assets/images";
import { pageMetadata } from "@/lib/seo";
import { AboutPage } from "@/site-pages/AboutPage";

export const metadata: Metadata = pageMetadata({
  title: "About NestSorted: Daily Amazon Finds Blog",
  absoluteTitle: true,
  description:
    "NestSorted is an independent blog sharing daily Amazon finds worth buying: home and kitchen, beauty and fashion, party, gifts, gadgets and cozy picks.",
  path: "/about",
  image: images["pantry-shelves"],
});

export default function Page() {
  return <AboutPage />;
}
