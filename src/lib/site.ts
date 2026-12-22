/** Site-wide settings. Change values here and they update everywhere. */
export const siteConfig = {
  name: "NestSorted",
  url: "https://nestsorted.faizan.click",
  tagline: "Daily Amazon finds, gifts and everyday products worth buying.",
  /** Kept under ~155 characters so search results show it in full. */
  description:
    "Daily Amazon finds worth buying: home and kitchen, beauty and fashion, party, gifts, gadgets and cozy picks, with honest pros, cons and measuring tips.",
  /** Square logo for search engines (Organization schema). Generated from src/app/icon.svg. */
  logo: { path: "/logo.png", width: 512, height: 512 },
  language: "en-US",
  pinterestUrl: "https://www.pinterest.com/nestsortedhome/",
  pinterestHandle: "@nestsortedhome",
  instagramUrl: "https://www.instagram.com/nestsortedfinds/",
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
