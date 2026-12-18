import { describe, expect, test } from "vitest";
import { TOOL_PAGES, PUBLISHED_TOOL_PAGES, getToolPage } from "@/lib/ki-tu/pages";
import { SYMBOL_GROUPS } from "@/lib/ki-tu/symbols";
import { GAMES } from "@/lib/ki-tu/games";
import { getStyle, FRAMES } from "@/lib/fancy";

/** Luật SEO/AdSense cho trang đã publish — fail = không được lên web. */
describe("trang đã publish", () => {
  for (const p of PUBLISHED_TOOL_PAGES) {
    const name = p.slug || "(trang trụ)";
    describe(name, () => {
      test("title ≤ 60, description 70–135 ký tự", () => {
        expect(p.metaTitle.length).toBeLessThanOrEqual(60);
        expect(p.metaDescription.length).toBeGreaterThanOrEqual(70);
        expect(p.metaDescription.length).toBeLessThanOrEqual(135);
      });

      test("có H1, intro, ≥ 2 FAQ, ≥ 40 mẫu, có hướng dẫn, mẫu không trùng", () => {
        expect(p.h1.length).toBeGreaterThan(0);
        expect(p.intro.length).toBeGreaterThan(40);
        expect(p.faqs.length).toBeGreaterThanOrEqual(2);
        expect(p.samples.length).toBeGreaterThanOrEqual(40);
        expect(p.guide.length).toBeGreaterThanOrEqual(2);
        expect(new Set(p.samples).size).toBe(p.samples.length);
      });

      test("tham chiếu hợp lệ (kiểu chữ, khung, nhóm ký hiệu, game, trang liên quan)", () => {
        for (const id of p.featuredStyles) expect(getStyle(id)).toBeDefined();
        expect(p.defaultFrame).toBeLessThan(FRAMES.length);
        for (const g of p.symbolGroups) expect(SYMBOL_GROUPS.some((s) => s.id === g)).toBe(true);
        for (const g of p.games) expect(GAMES[g]).toBeDefined();
        for (const r of p.related) expect(TOOL_PAGES.some((t) => t.slug === r)).toBe(true);
      });

      test("mẫu vừa giới hạn ký tự của game", () => {
        for (const g of p.games)
          expect(p.samples.filter((s) => Array.from(s).length > GAMES[g].maxChars)).toEqual([]);
      });

      test("lastmod dạng YYYY-MM-DD", () => {
        expect(p.lastmod).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      });
    });
  }

  test("title và description không trùng giữa các trang", () => {
    const titles = PUBLISHED_TOOL_PAGES.map((p) => p.metaTitle);
    const descs = PUBLISHED_TOOL_PAGES.map((p) => p.metaDescription);
    expect(new Set(titles).size).toBe(titles.length);
    expect(new Set(descs).size).toBe(descs.length);
  });

  test("slug không trùng", () => {
    const slugs = TOOL_PAGES.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  test("mỗi trang có mẫu riêng: trùng trang khác ≤ 10%", () => {
    for (const p of PUBLISHED_TOOL_PAGES) {
      const others = new Set(PUBLISHED_TOOL_PAGES.filter((o) => o !== p).flatMap((o) => o.samples));
      expect(p.samples.filter((s) => others.has(s)).length).toBeLessThanOrEqual(p.samples.length * 0.1);
    }
  });

  test("trang không tồn tại / chưa publish không truy cập được", () => {
    expect(getToolPage("khong-ton-tai")).toBeUndefined();
    for (const p of TOOL_PAGES.filter((t) => !t.published)) expect(getToolPage(p.slug)).toBeUndefined();
    expect(getToolPage("free-fire")).toBeDefined();
  });
});
