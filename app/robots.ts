import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Internal/non-SEO routes only. CSS/JS/images stay crawlable so
      // search engines can render pages. Pages that must not be
      // indexed use noindex metadata, not robots.txt.
      disallow: ["/api/"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
