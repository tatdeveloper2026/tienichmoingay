import { describe, expect, it } from "vitest";
import {
  leapMonthOfYear,
  lunarToSolar,
  lunarYearInfo,
  solarToLunar,
} from "@/lib/calendar/lunar";
import { dayDetail, nextTet } from "@/lib/calendar/detail";
import { solarTermsOfYear } from "@/lib/calendar/solar-terms";

describe("Vietnamese lunar conversion (UTC+7)", () => {
  it.each([
    [{ day: 10, month: 2, year: 2024 }, 2024],
    [{ day: 29, month: 1, year: 2025 }, 2025],
    [{ day: 17, month: 2, year: 2026 }, 2026],
    [{ day: 6, month: 2, year: 2027 }, 2027],
    [{ day: 26, month: 1, year: 2028 }, 2028],
  ])("Tết %o is 1/1 lunar", (solar, lunarYear) => {
    expect(solarToLunar(solar)).toEqual({
      day: 1, month: 1, year: lunarYear, leap: false,
    });
    expect(lunarToSolar({ day: 1, month: 1, year: lunarYear, leap: false }))
      .toEqual(solar);
  });

  it("14/12/2026 = mùng 6/11 Bính Ngọ, ngày Nhâm Tuất, Đại Tuyết", () => {
    const detail = dayDetail({ day: 14, month: 12, year: 2026 });
    expect(detail.lunar).toEqual({ day: 6, month: 11, year: 2026, leap: false });
    expect(detail.yearCanChi.label).toBe("Bính Ngọ");
    expect(detail.monthCanChi.label).toBe("Canh Tý");
    expect(detail.dayCanChi.label).toBe("Nhâm Tuất");
    expect(detail.solarTerm).toBe("Đại Tuyết");
    expect(detail.weekdayLabel).toBe("Thứ hai");
  });

  it("leap 6th month of 2025 starts 25/07/2025", () => {
    expect(leapMonthOfYear(2025)).toBe(6);
    expect(lunarToSolar({ day: 1, month: 6, year: 2025, leap: true }))
      .toEqual({ day: 25, month: 7, year: 2025 });
    expect(solarToLunar({ day: 25, month: 7, year: 2025 }))
      .toEqual({ day: 1, month: 6, year: 2025, leap: true });
  });

  it("rejects nonexistent lunar dates", () => {
    // 2026 has no leap month.
    expect(lunarToSolar({ day: 1, month: 6, year: 2026, leap: true })).toBeNull();
    // Find a 29-day month and ask for its day 30.
    const info = lunarYearInfo(2026);
    const short = info.months.find((m) => m.days === 29);
    expect(short).toBeDefined();
    if (short) {
      expect(
        lunarToSolar({ day: 30, month: short.month, year: 2026, leap: short.leap }),
      ).toBeNull();
    }
  });

  it("lunar year lengths: 2025 = 384 (leap), 2026 = 354, 2027 = 354", () => {
    expect(lunarYearInfo(2025).totalDays).toBe(384);
    expect(lunarYearInfo(2025).months).toHaveLength(13);
    expect(lunarYearInfo(2026).totalDays).toBe(354);
    expect(lunarYearInfo(2027).totalDays).toBe(354);
    expect(lunarYearInfo(2027).canChi.label).toBe("Đinh Mùi");
  });

  it("round-trips solar → lunar → solar across a leap year", () => {
    let cursor = { day: 1, month: 1, year: 2025 };
    for (let i = 0; i < 365; i += 1) {
      const lunar = solarToLunar(cursor);
      expect(lunarToSolar(lunar)).toEqual(cursor);
      const next = new Date(Date.UTC(cursor.year, cursor.month - 1, cursor.day + 1));
      cursor = {
        day: next.getUTCDate(),
        month: next.getUTCMonth() + 1,
        year: next.getUTCFullYear(),
      };
    }
  });

  it("next Tết from 14/12/2026 is 06/02/2027 (Đinh Mùi)", () => {
    expect(nextTet({ day: 14, month: 12, year: 2026 })).toEqual({
      date: { day: 6, month: 2, year: 2027 },
      lunarYear: 2027,
    });
  });

  it("solar term start dates 2025", () => {
    const terms = solarTermsOfYear(2025);
    expect(terms).toHaveLength(24);
    const byName = new Map(terms.map((t) => [t.name, t.date]));
    expect(byName.get("Lập Xuân")).toEqual({ day: 3, month: 2, year: 2025 });
    expect(byName.get("Xuân Phân")).toEqual({ day: 20, month: 3, year: 2025 });
    expect(byName.get("Đông Chí")).toEqual({ day: 21, month: 12, year: 2025 });
  });

  it("year 1990 = Canh Ngọ, Lộ Bàng Thổ, Tết 27/01/1990", () => {
    const info = lunarYearInfo(1990);
    expect(info.canChi.label).toBe("Canh Ngọ");
    expect(info.napAm).toBe("Lộ Bàng Thổ");
    expect(info.tet).toEqual({ day: 27, month: 1, year: 1990 });
  });
});
