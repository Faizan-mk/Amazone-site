import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { LegalSection } from "@/components/ui/LegalSection";
import { PageHeader } from "@/components/ui/PageHeader";
import { siteConfig } from "@/lib/site";

export const PRIVACY_LAST_UPDATED = "December 14, 2026";

export function PrivacyPolicyPage() {
  return (
    <Container narrow>
      <PageHeader eyebrow="Legal" title="Privacy Policy" intro={<p>Last updated: {PRIVACY_LAST_UPDATED}</p>} />

      <div className="rounded-3xl bg-green-soft p-6 text-[17px] leading-relaxed">
        <strong className="text-green">The short version:</strong> NestSorted is a simple static website. We don&apos;t
        have accounts, forms, comments or newsletters, and we don&apos;t collect your name or email. Third-party sites
        we link to (like Pinterest and, in the future, Amazon) have their own privacy policies and may use cookies when
        you visit them.
      </div>

      <LegalSection title="Who we are">
        <p>
          NestSorted ({siteConfig.url}) is an independent blog with kitchen and home organization ideas for small
          spaces. In this policy, &quot;we&quot; and &quot;us&quot; mean NestSorted.
        </p>
      </LegalSection>

      <LegalSection title="Information we collect">
        <p>We do not ask you for any personal information. There is no sign-up, contact form, comment box or newsletter on this site.</p>
        <p>
          Like almost every website, our hosting provider (Vercel) automatically processes basic technical data when
          you load a page — such as your IP address, browser type and the page requested — to deliver the site and
          keep it secure. We do not use this data to identify you.
        </p>
      </LegalSection>

      <LegalSection title="Cookies">
        <p>NestSorted itself does not set advertising or tracking cookies, and we do not currently run analytics tools.</p>
        <p>Third parties may set their own cookies when you interact with them:</p>
        <ul>
          <li>
            <strong>Pinterest</strong> — when you click &quot;Save&quot;, &quot;Follow&quot; or any link to Pinterest,
            you leave our site and Pinterest may use cookies under its own{" "}
            <a href="https://policy.pinterest.com/en/privacy-policy" target="_blank" rel="noopener noreferrer">privacy policy</a>.
          </li>
          <li>
            <strong>Amazon</strong> — in the future, some posts may link to products on Amazon. If you click one,
            Amazon may set cookies to track the referral and any qualifying purchase, under Amazon&apos;s own{" "}
            <a href="https://www.amazon.com/privacy" target="_blank" rel="noopener noreferrer">privacy notice</a>.
          </li>
        </ul>
        <p>You can block or delete cookies at any time in your browser settings.</p>
      </LegalSection>

      <LegalSection title="Third-party links">
        <p>
          Our articles link to other websites. We are not responsible for the content or privacy practices of those
          sites, so please review their policies when you visit them.
        </p>
      </LegalSection>

      <LegalSection title="Affiliate links">
        <p>
          {siteConfig.amazonDisclosure} When affiliate links are added, clicking them may let the retailer know you
          came from NestSorted. We do not receive your name, address or payment details. See our{" "}
          <Link href="/affiliate-disclosure">Affiliate Disclosure</Link> for details.
        </p>
      </LegalSection>

      <LegalSection title="Children's privacy">
        <p>This site is intended for adults and is not directed at children under 13. We do not knowingly collect information from children.</p>
      </LegalSection>

      <LegalSection title="Your rights">
        <p>
          Because we don&apos;t collect personal information directly, there is usually nothing for us to access,
          correct or delete. For data held by Pinterest, Amazon or our hosting provider, please contact them directly.
        </p>
      </LegalSection>

      <LegalSection title="Changes to this policy">
        <p>
          If we add analytics, advertising or other tools in the future, we will update this page and the &quot;Last
          updated&quot; date above before they go live.
        </p>
      </LegalSection>

      <LegalSection title="Contact">
        <p>
          Questions about this policy? Reach us through our{" "}
          <a href={siteConfig.pinterestUrl} target="_blank" rel="noopener noreferrer">Pinterest profile</a>, or see the{" "}
          <Link href="/contact">Contact page</Link>.
        </p>
      </LegalSection>
    </Container>
  );
}
