import type { MetadataRoute } from "next";
import {
  ROUTES,
  YEAR_PAGE_LAST_MODIFIED,
  absoluteUrl,
  indexableYearRange,
} from "@/lib/seo/site";
import { todayInVietnam } from "@/lib/calendar/lunar";

/**
 * Sitemap generated from the central route inventory. lastModified is
 * the real date stored in ROUTES (never a future date). Year pages are
 * listed only for the indexable window (see indexableYearRange); every
 * other /lich-am/[year] page is noindex,follow.
 */
// Recompute the year window daily (current year is Vietnam time).
export const revalidate = 86400;

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = Object.values(ROUTES)
    .filter((route) => route.inSitemap)
    .map((route) => ({
      url: absoluteUrl(route.path),
      lastModified: route.lastModified,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    }));

  const currentYear = todayInVietnam().year;
  const { from, to } = indexableYearRange(currentYear);
  const yearRoutes = Array.from({ length: to - from + 1 }, (_, i) => from + i).map(
    (year) => ({
      url: absoluteUrl(`/lich-am/${year}`),
      lastModified: YEAR_PAGE_LAST_MODIFIED,
      changeFrequency:
        year === currentYear || year === currentYear + 1
          ? ("monthly" as const)
          : ("yearly" as const),
      priority: year === currentYear || year === currentYear + 1 ? 0.7 : 0.6,
    }),
  );

  return [...staticRoutes, ...yearRoutes];
}
