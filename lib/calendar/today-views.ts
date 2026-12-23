import type { DayDetail, LunarMonthInfo, SolarDate } from "./types";
import { yearCanChi } from "./canchi";
import { dayDetail, nextTet, tetMilestones, upcomingRamMung1 } from "./detail";
import { addDays, diffDays, lunarToSolar, lunarYearInfo, solarToLunar, weekdayOf } from "./lunar";

/**
 * Pure "today"-dependent view models. Pages render them on the server
 * (ISR, may be stale) and client components recompute them from the
 * real Vietnam date after hydration. Keep them free of server-only code.
 */

export interface MonthSpan extends LunarMonthInfo {
  lastSolar: SolarDate;
}

/** Lunar months that overlap the given solar month (usually two). */
export function lunarMonthsInSolarMonth(month: number, year: number): MonthSpan[] {
  const first: SolarDate = { day: 1, month, year };
  const nextFirst: SolarDate =
    month === 12 ? { day: 1, month: 1, year: year + 1 } : { day: 1, month: month + 1, year };
  const last = addDays(nextFirst, -1);
  const lunarYear = solarToLunar(first).year;
  return [lunarYear, lunarYear + 1]
    .flatMap((y) => lunarYearInfo(y).months)
    .map((m) => ({ ...m, lastSolar: addDays(m.firstSolar, m.days - 1) }))
    .filter((m) => diffDays(m.firstSolar, last) >= 0 && diffDays(first, m.lastSolar) >= 0);
}

export interface LichAmTodayView {
  today: SolarDate;
  detail: DayDetail;
  months: MonthSpan[];
  /** Index in `months` of the lunar month containing today (-1 if none). */
  currentIndex: number;
  upcoming: DayDetail[];
}

export function lichAmTodayView(today: SolarDate): LichAmTodayView {
  const detail = dayDetail(today);
  const months = lunarMonthsInSolarMonth(today.month, today.year);
  const currentIndex = months.findIndex(
    (m) => diffDays(m.firstSolar, today) >= 0 && diffDays(today, m.lastSolar) >= 0,
  );
  return { today, detail, months, currentIndex, upcoming: upcomingRamMung1(today, 4) };
}

export interface TetView {
  tet: SolarDate;
  lunarYear: number;
  canChi: string;
  daysLeft: number;
  /** Sundays strictly after today and before Tết day. */
  sundaysLeft: number;
  /** 29 or 30: the last day of tháng Chạp (đêm giao thừa). */
  giaoThuaLunarDay: number;
  milestones: Array<{ label: string; date: SolarDate }>;
  upcomingTets: Array<{ year: number; canChi: string; date: SolarDate }>;
}

/** Next Tết (today counts while it is Tết day) plus its milestones. */
export function tetView(today: SolarDate): TetView {
  const { date: tet, lunarYear } = nextTet(today);
  const canChi = yearCanChi(lunarYear).label;
  const dates = tetMilestones(lunarYear);
  return {
    tet,
    lunarYear,
    canChi,
    daysLeft: diffDays(today, tet),
    sundaysLeft: sundaysBetween(today, tet),
    giaoThuaLunarDay: dates.giaoThuaLunarDay,
    milestones: [
      { label: "Ông Táo về trời (23 tháng Chạp)", date: dates.ongTao },
      { label: `Giao thừa (đêm ${dates.giaoThuaLunarDay} tháng Chạp)`, date: dates.giaoThua },
      { label: `Mùng 1 Tết ${lunarYear} (${canChi})`, date: tet },
      { label: "Rằm tháng Giêng", date: dates.ramThangGieng },
    ],
    upcomingTets: Array.from({ length: 6 }, (_, i) => {
      const year = lunarYear + i;
      const date = lunarToSolar({ day: 1, month: 1, year, leap: false });
      if (!date) throw new Error(`Cannot compute Tết ${year}`);
      return { year, canChi: yearCanChi(year).label, date };
    }),
  };
}

/** Number of Sundays strictly after `from` and strictly before `to`. */
export function sundaysBetween(from: SolarDate, to: SolarDate): number {
  const days = diffDays(from, to) - 1;
  if (days <= 0) return 0;
  // First day counted is from+1; find offset to the first Sunday.
  const firstWeekday = weekdayOf(addDays(from, 1));
  const offset = (7 - firstWeekday) % 7;
  return offset >= days ? 0 : Math.floor((days - 1 - offset) / 7) + 1;
}
