import { describe, expect, it } from "vitest";
import { adjacentMonth, isIndexableMonth, monthPath, monthView, parseMonthParam } from "@/lib/calendar/month-view";

describe("trang lịch âm theo tháng", () => {
  it("tháng 2/2027: có Tết (mùng 1 Giêng 06/02/2027) và Rằm", () => {
    const view = monthView(2, 2027);
    expect(view.days).toHaveLength(28);
    const tet = view.moonDays.find((m) => m.kind === "mung-1" && m.detail.lunar.month === 1)!;
    expect(tet.detail.solar).toEqual({ day: 6, month: 2, year: 2027 });
    expect(view.holidays.some((h) => h.names.some((n) => n.includes("Tết")))).toBe(true);
    expect(view.lunarMonths.map((m) => m.month)).toEqual([12, 1]);
  });
  it("ngày tốt ⊂ hoàng đạo, tiết khí đúng tháng", () => {
    for (let m = 1; m <= 12; m += 1) {
      const view = monthView(m, 2027);
      for (const g of view.goodDays) expect(g.detail.than.hoangDao).toBe(true);
      expect(view.solarTerms.length).toBe(2);
      for (const t of view.solarTerms) expect(t.date.month).toBe(m);
    }
  });
  it("năm nhuận dương lịch", () => {
    expect(monthView(2, 2028).days).toHaveLength(29);
  });
  it("tham số + điều hướng", () => {
    expect(parseMonthParam("thang-1")).toBe(1);
    expect(parseMonthParam("thang-12")).toBe(12);
    for (const bad of ["thang-0", "thang-13", "thang-01", "1", "thang-1x"]) expect(parseMonthParam(bad)).toBeNull();
    expect(adjacentMonth(1, 2027, -1)).toEqual({ month: 12, year: 2026 });
    expect(adjacentMonth(12, 2027, 1)).toEqual({ month: 1, year: 2028 });
    expect(monthPath(3, 2027)).toBe("/lich-am/2027/thang-3");
    expect(isIndexableMonth(2027, 2026)).toBe(true);
    expect(isIndexableMonth(2028, 2026)).toBe(false);
  });
});
