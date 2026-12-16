import type { MetadataRoute } from "next";
import { ROUTES, absoluteUrl } from "@/lib/seo/site";
import { todayInVietnam } from "@/lib/calendar/lunar";

/**
 * Dynamic sitemap generated from the central route inventory.
 * Year pages are only listed for years with real, complete content
 * (previous year through two years ahead), never mass-generated.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = Object.values(ROUTES)
    .filter((route) => route.inSitemap)
    .map((route) => ({
      url: absoluteUrl(route.path),
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    }));

  const currentYear = todayInVietnam().year;
  const yearRoutes = [currentYear - 1, currentYear, currentYear + 1, currentYear + 2].map(
    (year) => ({
      url: absoluteUrl(`/lich-am/${year}`),
      lastModified: new Date(Date.UTC(year, 0, 1)),
      changeFrequency:
        year === currentYear || year === currentYear + 1
          ? ("monthly" as const)
          : ("yearly" as const),
      priority: year === currentYear || year === currentYear + 1 ? 0.7 : 0.6,
    }),
  );

  return [...staticRoutes, ...yearRoutes];
}
