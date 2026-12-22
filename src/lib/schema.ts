import { absoluteUrl, siteConfig } from "@/lib/site";

/**
 * Schema.org (JSON-LD) building blocks.
 * Every node has a stable @id, so pages can point at the site's Organization and WebSite
 * instead of repeating them. Only facts that are true for this site go in here.
 */
export const ids = {
  organization: absoluteUrl("/#organization"),
  website: absoluteUrl("/#website"),
  logo: absoluteUrl("/#logo"),
};

const logo = {
  "@type": "ImageObject",
  "@id": ids.logo,
  url: absoluteUrl(siteConfig.logo.path),
  contentUrl: absoluteUrl(siteConfig.logo.path),
  width: siteConfig.logo.width,
  height: siteConfig.logo.height,
  caption: siteConfig.name,
};

/** Sitewide graph: who publishes the site, and the site itself. Rendered once in the root layout. */
export function siteGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ids.organization,
        name: siteConfig.name,
        url: absoluteUrl("/"),
        description: siteConfig.description,
        logo,
        image: { "@id": ids.logo },
        sameAs: [siteConfig.pinterestUrl, siteConfig.instagramUrl],
      },
      {
        "@type": "WebSite",
        "@id": ids.website,
        name: siteConfig.name,
        url: absoluteUrl("/"),
        description: siteConfig.description,
        inLanguage: siteConfig.language,
        publisher: { "@id": ids.organization },
        potentialAction: {
          "@type": "SearchAction",
          target: { "@type": "EntryPoint", urlTemplate: `${absoluteUrl("/articles")}?q={search_term_string}` },
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };
}

type Crumb = { name: string; path: string };

export function breadcrumbs(items: Crumb[]) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${absoluteUrl(items[items.length - 1].path)}#breadcrumb`,
    itemListElement: items.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  };
}

type WebPageInput = {
  type: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  path: string;
  name: string;
  description: string;
  crumbs?: Crumb[];
  extra?: Record<string, unknown>;
};

/** A page node linked to the sitewide WebSite, with an optional breadcrumb trail. */
export function webPage({ type, path, name, description, crumbs, extra }: WebPageInput) {
  const url = absoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": type,
        "@id": `${url}#webpage`,
        url,
        name,
        description,
        inLanguage: siteConfig.language,
        isPartOf: { "@id": ids.website },
        about: { "@id": ids.organization },
        ...(crumbs ? { breadcrumb: { "@id": `${url}#breadcrumb` } } : {}),
        ...extra,
      },
      ...(crumbs ? [breadcrumbs(crumbs)] : []),
    ],
  };
}
