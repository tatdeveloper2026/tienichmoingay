import type { MetadataRoute } from "next";
import {
  ROUTES,
  YEAR_PAGE_LAST_MODIFIED,
  absoluteUrl,
  indexableYearRange,
} from "@/lib/seo/site";
import { todayInVietnam } from "@/lib/calendar/lunar";
import { monthPath } from "@/lib/calendar/month-view";
import { PUBLISHED_TOOL_PAGES, toolPath } from "@/lib/ki-tu/pages";
import { NGAY_TOT_PAGES, ngayTotPagePath } from "@/lib/calendar/ngay-tot-pages";
import { dayPath, indexableDays } from "@/lib/calendar/day-page";

/**
 * Sitemap generated from the central route inventory. lastModified is
 * the real date stored in ROUTES (never a future date). Year pages are
 * listed only for the indexable window (see indexableYearRange); every
 * other /lich-am/[year] page is noindex,follow.
 */
// Recompute the year window daily (current year is Vietnam time).
export const revalidate = 86400;

const MONTH_PAGE_LAST_MODIFIED = "2026-12-21";
const DAY_PAGE_LAST_MODIFIED = "2026-12-23";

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

  // Trang tháng: 12 tháng năm nay + 12 tháng năm sau (isIndexableMonth).
  const monthRoutes = [currentYear, currentYear + 1].flatMap((year) =>
    Array.from({ length: 12 }, (_, i) => ({
      url: absoluteUrl(monthPath(i + 1, year)),
      lastModified: MONTH_PAGE_LAST_MODIFIED,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  );

  // Cụm kí tự đặc biệt: lastmod thật của từng trang (lib/ki-tu/tool-pages).
  const kiTuRoutes = PUBLISHED_TOOL_PAGES.map((page) => ({
    url: absoluteUrl(toolPath(page.slug)),
    lastModified: page.lastmod,
    changeFrequency: "monthly" as const,
    priority: page.slug ? 0.7 : 0.8,
  }));

  // Cụm ngày tốt theo dịp (Tết, cưới hỏi, khai trương, động thổ).
  const ngayTotRoutes = NGAY_TOT_PAGES.map((page) => ({
    url: absoluteUrl(ngayTotPagePath(page.slug)),
    lastModified: page.lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // Trang từng ngày: cửa sổ index quanh hôm nay (DAY_INDEX_WINDOW).
  const dayRoutes = indexableDays(todayInVietnam()).map((solar) => ({
    url: absoluteUrl(dayPath(solar)),
    lastModified: DAY_PAGE_LAST_MODIFIED,
    changeFrequency: "yearly" as const,
    priority: 0.5,
  }));

  return [...staticRoutes, ...yearRoutes, ...monthRoutes, ...ngayTotRoutes, ...kiTuRoutes, ...dayRoutes];
}
