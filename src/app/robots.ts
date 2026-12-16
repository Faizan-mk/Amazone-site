import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

// Every crawler (search engines and AI assistants alike) may read the whole site.
// The non-standard "Host" line was removed: Google ignores it.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
