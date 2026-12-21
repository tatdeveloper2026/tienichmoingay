import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import { PUBLISHED_TOOL_PAGES, toolPath } from "@/lib/ki-tu/pages";
import { kiTuBreadcrumb, kiTuMetadata } from "@/lib/ki-tu/seo";
import { NAV_ITEMS, TOOLS, relatedTools } from "@/lib/seo/tools";
import { absoluteUrl } from "@/lib/seo/site";

describe("cụm kí tự đặc biệt trên site", () => {
  it("đủ 40 trang, trang trụ là /ki-tu-dac-biet", () => {
    expect(PUBLISHED_TOOL_PAGES).toHaveLength(40);
    expect(toolPath("")).toBe("/ki-tu-dac-biet");
    expect(toolPath("free-fire")).toBe("/ki-tu-dac-biet/free-fire");
  });

  it("sitemap có đủ 40 URL, lastmod thật (không ở tương lai)", () => {
    const entries = sitemap();
    for (const page of PUBLISHED_TOOL_PAGES) {
      const entry = entries.find((e) => e.url === absoluteUrl(toolPath(page.slug)));
      expect(entry, page.slug || "hub").toBeDefined();
      expect(entry!.lastModified).toBe(page.lastmod);
      expect(page.lastmod <= "2026-12-21").toBe(true);
    }
    expect(new Set(entries.map((e) => e.url)).size).toBe(entries.length);
  });

  it("metadata: canonical tuyệt đối, title/description của trang", () => {
    for (const page of PUBLISHED_TOOL_PAGES) {
      const meta = kiTuMetadata(page);
      expect(meta.title).toBe(page.metaTitle);
      expect(meta.description).toBe(page.metaDescription);
      expect(meta.alternates?.canonical).toBe(absoluteUrl(toolPath(page.slug)));
    }
  });

  it("breadcrumb: trụ 2 mục, trang con 3 mục", () => {
    for (const page of PUBLISHED_TOOL_PAGES) {
      expect(kiTuBreadcrumb(page)).toHaveLength(page.slug ? 3 : 2);
    }
  });

  it("có trong menu + tìm kiếm, nhưng không chen vào 'Tiện ích liên quan' của trang lịch", () => {
    expect(NAV_ITEMS.some((i) => i.path === "/ki-tu-dac-biet")).toBe(true);
    expect(TOOLS.some((t) => t.path === "/ki-tu-dac-biet")).toBe(true);
    for (const t of TOOLS) {
      expect(relatedTools(t.path).some((r) => r.path === "/ki-tu-dac-biet")).toBe(false);
    }
  });
});
