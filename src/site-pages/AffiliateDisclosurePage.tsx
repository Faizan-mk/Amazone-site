import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { LegalSection } from "@/components/ui/LegalSection";
import { PageHeader } from "@/components/ui/PageHeader";
import { siteConfig } from "@/lib/site";

export function AffiliateDisclosurePage() {
  return (
    <Container narrow>
      <PageHeader eyebrow="Legal" title="Affiliate Disclosure" intro={<p>Last updated: December 14, 2026</p>} />

      <p className="rounded-3xl bg-gold-soft p-6 font-serif text-2xl leading-snug text-green">
        {siteConfig.amazonDisclosure}
      </p>

      <LegalSection title="What this means">
        {/* After Amazon Associates approval, replace this paragraph's first sentence with:
            "NestSorted is a participant in the Amazon Services LLC Associates Program, ..." */}
        <p>
          NestSorted is applying to the Amazon Services LLC Associates Program, an affiliate advertising program
          designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon.com.
          Right now, no posts contain affiliate links.
        </p>
        <p>
          Once approved, some posts may contain links to products. If you click one of those links and make a purchase, we may earn a
          small commission. <strong>It never costs you anything extra</strong> — the price you pay is the same.
        </p>
      </LegalSection>

      <LegalSection title="How we choose what to mention">
        <ul>
          <li>We describe types of products and explain what to measure or check before buying.</li>
          <li>We do not write fake reviews, and we never claim to have tested a product unless we actually have.</li>
          <li>We do not show made-up ratings, and prices change often, so we don&apos;t list them.</li>
          <li>A commission never decides what we recommend. Many tips in our guides need no products at all.</li>
        </ul>
      </LegalSection>

      <LegalSection title="How to spot affiliate links">
        <p>
          Product suggestions appear in clearly labeled &quot;Product idea&quot; boxes inside articles. Any link in
          those boxes may be an affiliate link. Articles also include a short note near the top linking back to this
          page.
        </p>
      </LegalSection>

      <LegalSection title="Questions">
        <p>
          If you have a question about this disclosure, reach us through our{" "}
          <a href={siteConfig.pinterestUrl} target="_blank" rel="noopener noreferrer">Pinterest profile</a>. You can
          also read our <Link href="/privacy-policy">Privacy Policy</Link>.
        </p>
      </LegalSection>
    </Container>
  );
}
