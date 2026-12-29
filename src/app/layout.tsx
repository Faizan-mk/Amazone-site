import type { Metadata, Viewport } from "next";
import { DM_Serif_Display, Nunito } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { LogoMark } from "@/components/icons/Icons";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteGraph } from "@/lib/schema";
import { siteConfig } from "@/lib/site";
import "./globals.css";

// Fonts are downloaded at build time and served from this site (no requests to Google from visitors).
const serif = DM_Serif_Display({
  variable: "--font-dm-serif",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

const sans = Nunito({
  variable: "--font-nunito",
  weight: ["500", "600", "700", "800"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — Daily Amazon Finds, Gifts & Everyday Products`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  publisher: siteConfig.name,
  // Lets feed readers and AI tools find the RSS feed from any page.
  alternates: { types: { "application/rss+xml": [{ url: "/feed.xml", title: `${siteConfig.name} — latest guides` }] } },

  // ───────────────────────────────────────────────────────────────────────────
  // PINTEREST DOMAIN VERIFICATION (p:domain_verify)
  // 1. In Pinterest: Settings → Claimed accounts → Claim website → "Add HTML tag".
  // 2. Copy only the content value from the tag Pinterest gives you.
  // 3. Uncomment the line below, paste the value, then redeploy.
  // This outputs: <meta name="p:domain_verify" content="YOUR_CODE_HERE" /> in <head>.
  //
  other: { "p:domain_verify": "fcc6e4fe19db09a2cfadb407748d2f91" },
  verification: { google: "VU0WxJgOCrRhf1h7kCUa5zsiJ-zTH-W3-GxFUrPE3Bo" },
  // ───────────────────────────────────────────────────────────────────────────
};

export const viewport: Viewport = {
  themeColor: "#22432D",
};

// Marks the page as "animations on" before first paint, so intro elements can start hidden
// without a flash. Fail-safe: if the animation script never starts (blocked JS, slow network),
// the class is removed after 3 seconds and everything shows normally.
// Dark/light mode: apply the saved choice before first paint (design only).
const themeBootScript = `(function(){try{var m=localStorage.getItem('nestsorted-mode');if(m==='dark')document.documentElement.classList.add('dark')}catch(e){}})();`;

const motionBootScript = `(function(){try{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;var d=document.documentElement;d.classList.add('js-motion');setTimeout(function(){if(!window.__nsMotion)d.classList.remove('js-motion')},3000)}catch(e){}})();`;

// Google tag (container GTM-KQS2WF99). Loaded once here, so it runs on every page. Do not add it to single pages.
const googleTagSrc = "https://www.googletagmanager.com/gtm.js?id=GTM-KQS2WF99";
const googleTagScript = `
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
`;

// Splash progress (like bitzsol.com): LOADING on the left, the number on
// the right counts 0 -> 100 in sync with the gradient line filling below.
// Runs right after the splash markup; CSS animation is the no-JS fallback.
const splashProgressScript = `(function(){if(window.__nsSplash)return;window.__nsSplash=1;var fill=document.getElementById('ns-splash-fill');var pct=document.getElementById('ns-splash-pct');if(!fill||!pct)return;fill.style.animation='none';function set(n){pct.textContent=String(n);fill.style.width=n+'%'}if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches){set(100);return}var start=null,duration=1700,done=false;function frame(ts){if(done)return;if(start===null)start=ts;var p=Math.min(1,(ts-start)/duration);set(Math.round(p*100));if(p<1){requestAnimationFrame(frame)}else{done=true}}requestAnimationFrame(frame);var t0=Date.now();var iv=setInterval(function(){if(done){clearInterval(iv);return}var p=Math.min(1,(Date.now()-t0)/duration);set(Math.round(p*100));if(p>=1){done=true;clearInterval(iv)}},50);set(0)})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} h-full`} suppressHydrationWarning>
      <head>
        <meta name="google-site-verification" content="ZJRKS7WDjG7_ruwKmaC_rcq478R45NajCEw7jVl4kZI" />
        <script async src={googleTagSrc} />
        <script dangerouslySetInnerHTML={{ __html: googleTagScript }} />
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
        <script dangerouslySetInnerHTML={{ __html: motionBootScript }} />
      </head>
      <body className="flex min-h-full flex-col">
        {/* Splash screen: shows on every page load/reload, then fades out by itself.
            Pure CSS animation, content stays in the DOM underneath (no SEO harm),
            aria-hidden + pointer-events off once faded. */}
        <div className="ns-splash" aria-hidden="true">
          <div className="ns-splash-inner">
            <span className="ns-splash-mark">
              <LogoMark size={44} />
            </span>
            <span className="ns-splash-name">
              Nest<i>Sorted</i>
            </span>
            <span className="ns-splash-tag">Daily Amazon Finds, Gifts &amp; Everyday Products</span>
          </div>
          <div className="ns-splash-progress">
            <div className="ns-splash-progress-row">
              <span className="ns-splash-loading">LOADING</span>
              <span id="ns-splash-pct" className="ns-splash-pct" suppressHydrationWarning>0</span>
            </div>
            <span className="ns-splash-bar">
              <span id="ns-splash-fill" className="ns-splash-fill" suppressHydrationWarning />
            </span>
          </div>
        </div>
        <script dangerouslySetInnerHTML={{ __html: splashProgressScript }} />
        <JsonLd data={siteGraph()} />
        <MotionProvider />
        <a
          href="#main"
          className="sr-only z-100 rounded-xl bg-green px-4 py-2.5 font-bold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
