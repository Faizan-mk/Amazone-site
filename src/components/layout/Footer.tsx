import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { categories, categorySlugs } from "@/lib/categories";
import { footerNav, siteConfig } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 border-t border-line bg-cream-2 pb-24 md:pb-0">
      <Container>
        <div data-reveal className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo tone="dark" />
            <p className="mt-4 max-w-sm text-muted">{siteConfig.tagline}</p>
            <a
              href={siteConfig.pinterestUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block font-extrabold text-green underline decoration-gold decoration-2 underline-offset-4"
            >
              Follow {siteConfig.pinterestHandle} on Pinterest
            </a>
          </div>

          <div>
            <h2 className="mb-3 text-sm font-extrabold tracking-widest text-green uppercase">Explore</h2>
            <ul className="grid gap-2 font-bold">
              <li><Link className="hover:text-green hover:underline" href="/articles">All articles</Link></li>
              {categorySlugs.slice(0, 4).map((slug) => (
                <li key={slug}>
                  <Link className="hover:text-green hover:underline" href={`/articles?category=${slug}`}>
                    {categories[slug].label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-3 text-sm font-extrabold tracking-widest text-green uppercase">NestSorted</h2>
            <ul className="grid gap-2 font-bold">
              {footerNav.map((item) => (
                <li key={item.href}>
                  <Link className="hover:text-green hover:underline" href={item.href}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap justify-between gap-3 border-t border-line py-6 text-sm text-muted">
          <p>{siteConfig.amazonDisclosure}</p>
          <p>
            © {year} {siteConfig.name} · Photos: StockSnap, rawpixel &amp; Wikimedia Commons (pantry jars by
            Shixart1985, CC BY 4.0)
          </p>
        </div>
      </Container>
    </footer>
  );
}
