import type { Metadata } from "next";
import { images } from "@/assets/images";
import { pageMetadata } from "@/lib/seo";
import { AboutPage } from "@/site-pages/AboutPage";

export const metadata: Metadata = pageMetadata({
  title: "About NestSorted: Small-Space Organizing Blog",
  absoluteTitle: true,
  description:
    "NestSorted is an independent blog with practical kitchen and home organization ideas for small apartments, rentals and tiny kitchens.",
  path: "/about",
  image: images["pantry-shelves"],
});

export default function Page() {
  return <AboutPage />;
}
