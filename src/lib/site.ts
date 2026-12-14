/** Site-wide settings. Change values here and they update everywhere. */
export const siteConfig = {
  name: "NestSorted",
  url: "https://nestsorted.faizan.click",
  tagline: "Simple kitchen and home organization ideas for small spaces.",
  description:
    "Simple kitchen and home organization ideas for small spaces. Practical guides with measuring tips for pantries, drawers, under-sink cabinets, bathrooms and renter-friendly storage.",
  pinterestUrl: "https://www.pinterest.com/nestsortedhome/",
  pinterestHandle: "@nestsortedhome",
  locale: "en_US",
  /** Required Amazon Associates sentence. Shown in the footer of every page and on the Disclosure page. */
  amazonDisclosure: "As an Amazon Associate I earn from qualifying purchases.",
} as const;

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "Articles", href: "/articles" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const footerNav = [
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Affiliate Disclosure", href: "/affiliate-disclosure" },
] as const;

/** Builds an absolute URL on the live domain, e.g. absoluteUrl("/about"). */
export function absoluteUrl(path = "/"): string {
  return new URL(path, siteConfig.url).toString();
}
