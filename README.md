# NestSorted

Simple kitchen and home organization ideas for small spaces.

- Live site: https://nestsorted.faizan.click
- Pinterest: https://www.pinterest.com/nestsortedhome/

Built with Next.js (App Router), Tailwind CSS and MDX. Every page is generated as static HTML at build time. There is no database, no CMS and no login. Animations use GSAP and switch off for visitors who have "reduce motion" turned on.

---

## 1. Run the site locally

You need [Node.js](https://nodejs.org) 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000. Pages reload as you edit files.

To check the production build before you deploy:

```bash
npm run lint
npm run build
npm start
```

---

## 2. Project structure

```
src/
  app/                 Routes (thin files: metadata + which page to render)
  site-pages/          The actual page layouts (Home, Articles, Article, About, ...)
  components/
    home/              Homepage sections (Hero, collage, How it works, Pinterest CTA)
    blog/              Pin cards, masonry grid, filters, ProductPick, FAQ
    layout/            Header, footer, navigation, logo
    motion/            GSAP animations (MotionProvider)
    mdx/               Components available inside posts (Tip, ProductPick)
    ui/                Small shared pieces (buttons, headings, container)
    seo/               JSON-LD structured data
  content/posts/       Blog posts (one .mdx file per post)
  assets/images/       All photos + index.ts (the image registry) + PHOTO-CREDITS.txt
  lib/                 Site settings, categories, post loading, SEO helpers
```

Site-wide settings (name, URL, tagline, Pinterest link) live in `src/lib/site.ts`.

---

## 3. Add a new post

1. Create a file in `src/content/posts/`. The file name becomes the URL:
   `my-new-post.mdx` → `/articles/my-new-post`.
2. Start it with this frontmatter:

```mdx
---
title: "Your Post Title"
description: "One or two sentences for Google and social previews (about 150 characters)."
excerpt: "A short teaser shown on the article cards."
date: "2027-01-15"
category: "kitchen"
image: "small-kitchen"
imageAlt: "Describe what is in the photo"
featured: false
faqs:
  - question: "A question readers ask?"
    answer: "A short, helpful answer."
---

Your intro paragraph...

## First section heading
```

- **category** must be one of: `kitchen`, `pantry`, `drawers`, `under-sink`, `bathroom`, `renters`, `cozy-finds` (see `src/lib/categories.ts`).
- **image** is a key from the image registry (next section).
- **featured: true** puts the post first on the homepage.
- **faqs** is optional. It shows a FAQ section and adds FAQ structured data for Google.
- The build stops with a clear error if a field is missing or a category or image key is wrong.

Inside the post you can use:

```mdx
<Tip type="measure">
Measure the inside width of the cabinet before buying anything.
</Tip>

<Tip>A general tip.</Tip>
```

Then run `npm run build` to check it. The post is added to the Articles page, the homepage, the sitemap and "related posts" automatically.

### Add a new image

1. Put the photo (JPG, about 1200–1600px wide) in `src/assets/images/`, e.g. `open-shelves.jpg`.
2. Open `src/assets/images/index.ts`, import it and add it to the `images` list:

```ts
import openShelves from "./open-shelves.jpg";
// ...
export const images = {
  // ...
  "open-shelves": openShelves,
};
```

3. Use `image: "open-shelves"` in a post.
4. If the photo needs credit, add it to `PHOTO-CREDITS.txt` (and the footer, for CC BY photos).

Only use photos you own or that have a license allowing commercial use. **Do not use Amazon product photos.**

---

## 4. Affiliate links (ProductPick)

Posts can show a product suggestion box:

```mdx
<ProductPick
  name="Over-the-door pantry rack"
  description="What it is and why it helps in a small space."
  bestFor="Who or what it suits."
  lookFor="What to check before buying (sizes, materials)."
  href="#affiliate-link"
/>
```

While `href` is `#affiliate-link`, the box shows "Product link coming soon" and no link.

**After your Amazon Associates account is approved:**

1. Replace `#affiliate-link` in each post with your real affiliate URL (search the posts for `#affiliate-link`). The link automatically gets `rel="sponsored nofollow"` and opens in a new tab.
2. Optionally add `cta="Check price on Amazon"` to change the button text.
3. Update the wording on the Affiliate Disclosure page (`src/site-pages/AffiliateDisclosurePage.tsx`). It currently says the site is *applying* to the program. Change it to say the site participates.

Rules to keep the site compliant: no Amazon product photos, prices, star ratings or logos, and no claims that you tested a product unless you did. The sentence "As an Amazon Associate I earn from qualifying purchases." is already in the footer of every page and on the disclosure page.

---

## 5. Deploy on Vercel

1. Push this project to a GitHub repository.
2. Sign in at https://vercel.com with GitHub and click **Add New → Project**.
3. Import the repository. Vercel detects Next.js. Keep the default settings and click **Deploy**.
4. Every push to the main branch redeploys the site automatically.

No environment variables are needed.

---

## 6. Connect `nestsorted.faizan.click` (Hostinger DNS)

This adds only the `nestsorted` subdomain. Your root domain `faizan.click` and its existing records are not touched.

**In Vercel:**

1. Open the project → **Settings → Domains**.
2. Add `nestsorted.faizan.click`.
3. Vercel shows the CNAME value to use (for example `cname.vercel-dns.com`, or a project-specific value like `xxxx.vercel-dns-017.com`). Copy exactly what Vercel shows.

**In Hostinger:**

1. Go to **Domains → faizan.click → DNS / Nameservers → DNS records**.
2. Add a new record:

   | Type  | Name         | Points to / Target              | TTL     |
   |-------|--------------|---------------------------------|---------|
   | CNAME | `nestsorted` | the value Vercel gave you       | default |

3. Save. **Do not** edit or delete the existing `@` (A) records or `www` record, which belong to the root domain.
4. If a record for `nestsorted` already exists (A or CNAME), delete only that one before adding the new CNAME.

DNS usually updates within minutes (sometimes up to 24–48 hours). Vercel then shows the domain as valid and issues the HTTPS certificate automatically.

If you ever change the domain, update `url` in `src/lib/site.ts` so canonical URLs, the sitemap and social tags stay correct.

---

## 7. Pinterest domain verification

1. In Pinterest: **Settings → Claimed accounts → Claim website**, choose **Add HTML tag**.
2. Copy only the `content` value from the tag.
3. Open `src/app/layout.tsx`, find the `PINTEREST DOMAIN VERIFICATION` comment, uncomment the `other:` line and paste the code:

```ts
other: { "p:domain_verify": "YOUR_CODE_HERE" },
```

4. Push. After Vercel redeploys, click **Verify** in Pinterest.

---

## 8. SEO included

- A unique title, description and canonical URL on every page
- Open Graph and Twitter card tags (with the post photo)
- `/sitemap.xml` and `/robots.txt`, generated automatically
- JSON-LD structured data: WebSite, BlogPosting, Breadcrumb, FAQ
- Semantic HTML, alt text on images, a skip link and keyboard focus styles

## Photo credits

See `src/assets/images/PHOTO-CREDITS.txt`.
