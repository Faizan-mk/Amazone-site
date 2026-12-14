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
};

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
}: PageSeo): Metadata {
  const url = absoluteUrl(path);
  const ogImage = {
    url: absoluteUrl(image.src),
    width: image.width,
    height: image.height,
    alt: imageAlt ?? title,
  };

  return {
    title,
    description,
    alternates: { canonical: url },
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
