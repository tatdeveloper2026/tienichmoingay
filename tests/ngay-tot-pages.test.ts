import { describe, expect, it } from "vitest";
import {
  NGAY_TOT_PAGES,
  dayRow,
  folkFlags,
  getNgayTotPage,
  lunarRangeDays,
  purposeYear,
  resolveLunarEnd,
} from "@/lib/calendar/ngay-tot-pages";
import { NGAY_TOT_PAGE_CONTENT } from "@/lib/seo/ngay-tot-pages-content";

describe("cụm ngày tốt theo dịp", () => {
  it("tháng Chạp Bính Ngọ: 08/01 → 05/02/2027, 29 ngày", () => {
    const page = getNgayTotPage("thang-chap-2026");
    if (page?.kind !== "lunar-range") throw new Error("missing");
    const days = lunarRangeDays(page.from, resolveLunarEnd(page.to));
    expect(days).toHaveLength(29);
    expect(days[0]!.solar).toEqual({ day: 8, month: 1, year: 2027 });
    expect(days.at(-1)!.solar).toEqual({ day: 5, month: 2, year: 2027 });
    const ongTao = days.find((d) => d.lunar.day === 23)!;
    expect(ongTao.solar).toEqual({ day: 30, month: 1, year: 2027 });
    expect(ongTao.weekdayLabel).toBe("Thứ bảy");
    const ram = days.find((d) => d.lunar.day === 15)!;
    expect(ram.solar).toEqual({ day: 22, month: 1, year: 2027 });
    expect(ram.weekdayLabel).toBe("Thứ sáu");
  });

  it("xuất hành Tết 2027: mùng 1 = 06/02/2027, 10 ngày, có hướng", () => {
    const page = getNgayTotPage("xuat-hanh-tet-2027");
    if (page?.kind !== "lunar-range") throw new Error("missing");
    const rows = lunarRangeDays(page.from, resolveLunarEnd(page.to)).map(dayRow);
    expect(rows).toHaveLength(10);
    expect(rows[0]!.detail.solar).toEqual({ day: 6, month: 2, year: 2027 });
    expect(rows.every((r) => r.hyThan && r.taiThan)).toBe(true);
    // mùng 5 = Nguyệt Kỵ (nội dung trang khai trương nhắc tới)
    expect(rows[4]!.detail.solar).toEqual({ day: 10, month: 2, year: 2027 });
    expect(rows[4]!.flags).toContain("Nguyệt Kỵ");
  });

  it("ngày Tốt luôn là hoàng đạo; hắc đạo luôn Xấu", () => {
    const page = getNgayTotPage("thang-chap-2026");
    if (page?.kind !== "lunar-range") throw new Error("missing");
    for (const r of lunarRangeDays(page.from, resolveLunarEnd(page.to)).map(dayRow)) {
      if (r.verdict === "tot") expect(r.detail.than.hoangDao).toBe(true);
      if (!r.detail.than.hoangDao) expect(r.verdict).toBe("xau");
    }
  });

  it("Tam Nương / Nguyệt Kỵ", () => {
    expect(folkFlags({ day: 3, month: 1, year: 2027, leap: false })).toEqual(["Tam Nương"]);
    expect(folkFlags({ day: 23, month: 1, year: 2027, leap: false })).toEqual(["Nguyệt Kỵ"]);
    expect(folkFlags({ day: 4, month: 1, year: 2027, leap: false })).toEqual([]);
  });

  it("cưới hỏi 2027: 12 tháng, best không vướng cờ, tháng 7 âm bị đánh dấu", () => {
    const months = purposeYear("cuoi-hoi", 2027);
    expect(months).toHaveLength(12);
    for (const m of months) {
      expect(m.best.every((d) => d.flags.length === 0)).toBe(true);
      expect(m.days.every((d) => d.detail.than.hoangDao && d.score >= 70)).toBe(true);
    }
    const thang7Am = months.flatMap((m) => m.days).filter((d) => d.detail.lunar.month === 7 && !d.detail.lunar.leap);
    expect(thang7Am.length).toBeGreaterThan(0);
    expect(thang7Am.every((d) => d.flags.includes("tháng 7 âm"))).toBe(true);
  });

  it("mỗi trang có nội dung riêng", () => {
    for (const p of NGAY_TOT_PAGES) {
      expect(NGAY_TOT_PAGE_CONTENT[p.slug]?.blocks.length).toBeGreaterThanOrEqual(3);
    }
    expect(new Set(NGAY_TOT_PAGES.map((p) => p.slug)).size).toBe(NGAY_TOT_PAGES.length);
  });
});
