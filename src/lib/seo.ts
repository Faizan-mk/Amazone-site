import type { Metadata } from "next";
import type { StaticImageData } from "next/image";
import { defaultShareImage } from "@/assets/images";
import { absoluteUrl, siteConfig } from "@/lib/site";

type PageSeo = {
  title: string;
  description: string;
  /** Path on this site, e.g. "/about". Used for the canonical URL. */
  path: string;
  image?: StaticImageData;
  imageAlt?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  /** Skip the " | NestSorted" suffix, e.g. for long article titles that would be cut off in results. */
  absoluteTitle?: boolean;
};

/** Search results show roughly 60 characters of a title before cutting it off. */
const TITLE_LIMIT = 60;
const TITLE_SUFFIX = ` | ${siteConfig.name}`;

/** Adds the brand suffix only when the whole title still fits in search results. */
export function fitsWithSuffix(title: string): boolean {
  return title.length + TITLE_SUFFIX.length <= TITLE_LIMIT;
}

/** Builds unique title, description, canonical, Open Graph and Twitter tags for a page. */
export function pageMetadata({
  title,
  description,
  path,
  image = defaultShareImage,
  imageAlt,
  type = "website",
  publishedTime,
  modifiedTime,
  absoluteTitle = false,
}: PageSeo): Metadata {
  const url = absoluteUrl(path);
  const ogImage = {
    url: absoluteUrl(image.src),
    width: image.width,
    height: image.height,
    alt: imageAlt ?? title,
  };

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url,
      types: { "application/rss+xml": [{ url: "/feed.xml", title: `${siteConfig.name} — latest guides` }] },
    },
    openGraph: {
      type,
      url,
      title,
      description,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      images: [ogImage],
      ...(type === "article" ? { publishedTime, modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage.url],
    },
  };
}
