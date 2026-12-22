import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { categories, categorySlugs } from "@/lib/categories";
import { footerNav, siteConfig } from "@/lib/site";
import { BackToTop } from "./BackToTop";
import { Logo } from "./Logo";

const INSTAGRAM_URL = "https://www.instagram.com/nestsortedfinds/";

/** Dark footer, center-aligned on mobile and PC (Design 1). */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 bg-[#1c2b22] pb-28 text-center text-[#f4efe2] md:pb-0">
      <Container>
        <div
          data-reveal-batch
          className="grid justify-items-center gap-10 py-14 text-center sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]"
        >
          <div className="flex flex-col items-center">
            <div className="flex justify-center">
              <Logo tone="light" />
            </div>
            <p className="mx-auto mt-4 max-w-sm text-[#cfddcf]">
              Things you didn&apos;t know you needed — a new Amazon find every single day.
            </p>
            <div className="mt-5 flex items-center justify-center gap-3">
              <a
                href={siteConfig.pinterestUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`NestSorted on Pinterest (${siteConfig.pinterestHandle})`}
                className="ns-btn grid size-11 place-items-center rounded-full border-2 border-gold font-extrabold hover:bg-gold hover:text-[#1c2b22]"
              >
                P
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="NestSorted on Instagram (@nestsortedfinds)"
                className="ns-btn grid size-11 place-items-center rounded-full border-2 border-gold font-extrabold hover:bg-gold hover:text-[#1c2b22]"
              >
                ◎
              </a>
            </div>
          </div>

          <nav aria-label="Explore" className="text-center">
            <h2 className="mb-4 text-sm font-extrabold tracking-[0.14em] text-gold-2 uppercase">Explore</h2>
            <ul className="grid justify-items-center gap-2.5 font-bold">
              <li><Link className="hover:text-gold-2 hover:underline" href="/">Home</Link></li>
              <li><Link className="hover:text-gold-2 hover:underline" href="/articles">All articles</Link></li>
              <li><Link className="hover:text-gold-2 hover:underline" href="/articles">Trending picks</Link></li>
              <li><Link className="hover:text-gold-2 hover:underline" href="/about">About us</Link></li>
            </ul>
          </nav>

          <nav aria-label="Categories" className="text-center">
            <h2 className="mb-4 text-sm font-extrabold tracking-[0.14em] text-gold-2 uppercase">Categories</h2>
            <ul className="grid justify-items-center gap-2.5 font-bold">
              {categorySlugs.map((slug) => (
                <li key={slug}>
                  <Link className="hover:text-gold-2 hover:underline" href={`/articles?category=${slug}`}>
                    {categories[slug].label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Help and legal" className="text-center">
            <h2 className="mb-4 text-sm font-extrabold tracking-[0.14em] text-gold-2 uppercase">Help &amp; Legal</h2>
            <ul className="grid justify-items-center gap-2.5 font-bold">
              {footerNav.map((item) => (
                <li key={item.href}>
                  <Link className="hover:text-gold-2 hover:underline" href={item.href}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div data-reveal className="border-t border-white/20 py-6 text-center text-sm text-[#cfddcf]">
          <p>
            © {year} {siteConfig.name}. All rights reserved. Photos: StockSnap, rawpixel &amp; Wikimedia Commons
            (pantry jars by Shixart1985, CC BY 4.0).
          </p>
          <p className="mx-auto mt-2 max-w-3xl">
            {siteConfig.amazonDisclosure} Amazon and the Amazon logo are trademarks of Amazon.com, Inc. or its
            affiliates.
          </p>
        </div>
      </Container>
      <BackToTop />
    </footer>
  );
}
