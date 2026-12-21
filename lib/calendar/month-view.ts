import type { DayDetail, SolarDate } from "./types";
import { dayDetail } from "./detail";
import { isGoodDay, scoreDay } from "./detail";
import { solarTermsOfYear } from "./solar-terms";

export const SOLAR_MONTH_DAYS = (month: number, year: number): number =>
  new Date(Date.UTC(year, month, 0)).getUTCDate();

export interface MonthView {
  month: number;
  year: number;
  days: DayDetail[];
  /** Mùng 1 và Rằm (15 âm) rơi trong tháng dương này. */
  moonDays: { detail: DayDetail; kind: "mung-1" | "ram" }[];
  holidays: { detail: DayDetail; names: string[] }[];
  hoangDao: DayDetail[];
  /** Hoàng đạo + trực ≥ 70 cho việc chung (cùng luật /ngay-tot). */
  goodDays: { detail: DayDetail; score: number }[];
  solarTerms: { name: string; date: SolarDate }[];
  /** Tháng âm (kèm năm âm) mà tháng dương này đi qua, theo thứ tự. */
  lunarMonths: { month: number; year: number; leap: boolean }[];
}

export function monthView(month: number, year: number): MonthView {
  const total = SOLAR_MONTH_DAYS(month, year);
  const days = Array.from({ length: total }, (_, i) => dayDetail({ day: i + 1, month, year }));
  const lunarMonths: MonthView["lunarMonths"] = [];
  for (const d of days) {
    const last = lunarMonths.at(-1);
    if (!last || last.month !== d.lunar.month || last.year !== d.lunar.year || last.leap !== d.lunar.leap) {
      lunarMonths.push({ month: d.lunar.month, year: d.lunar.year, leap: d.lunar.leap });
    }
  }
  return {
    month,
    year,
    days,
    moonDays: days
      .filter((d) => d.lunar.day === 1 || d.lunar.day === 15)
      .map((detail) => ({ detail, kind: detail.lunar.day === 1 ? "mung-1" : "ram" })),
    holidays: days.filter((d) => d.holidays.length > 0).map((detail) => ({ detail, names: detail.holidays })),
    hoangDao: days.filter((d) => d.than.hoangDao),
    goodDays: days
      .map((detail) => scoreDay(detail, "viec-chung"))
      .filter((scored) => isGoodDay(scored))
      .map(({ detail, score }) => ({ detail, score })),
    solarTerms: solarTermsOfYear(year).filter((t) => t.date.month === month),
    lunarMonths,
  };
}

export function adjacentMonth(month: number, year: number, delta: 1 | -1): { month: number; year: number } {
  const index = year * 12 + (month - 1) + delta;
  return { month: (index % 12) + 1, year: Math.floor(index / 12) };
}

export function monthPath(month: number, year: number): string {
  return `/lich-am/${year}/thang-${month}`;
}

/** Trang tháng được index: 12 tháng năm hiện tại + 12 tháng năm sau. */
export function isIndexableMonth(year: number, currentVnYear: number): boolean {
  return year === currentVnYear || year === currentVnYear + 1;
}

export function parseMonthParam(raw: string): number | null {
  const match = /^thang-(\d{1,2})$/.exec(raw);
  if (!match) return null;
  const month = Number(match[1]);
  return month >= 1 && month <= 12 && String(month) === match[1] ? month : null;
}
