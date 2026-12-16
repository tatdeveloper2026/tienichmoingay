import {
  HOLIDAYS,
  type HolidayDef,
} from "@/lib/calendar/holidays";
import {
  diffDays,
  lunarToSolar,
  solarToLunar,
  todayInVietnam,
  weekdayOf,
} from "@/lib/calendar/lunar";
import type { LunarDate, SolarDate } from "@/lib/calendar/types";

/**
 * Holiday service layer. Data is the local fixed-holiday dataset in
 * lib/calendar/holidays.ts; lunar holidays are converted with the real
 * UTC+7 algorithm. Swap this implementation for an API later without
 * touching the UI. Official days off / make-up holidays are NOT
 * included — they are announced yearly by the government.
 */
export interface HolidayOccurrence {
  def: HolidayDef;
  solar: SolarDate;
  lunar: LunarDate;
  weekday: number;
  /** Days from today (Asia/Ho_Chi_Minh); negative when already passed. */
  daysUntil: number;
}

function occurrenceInYear(
  def: HolidayDef,
  year: number,
  today: SolarDate,
): HolidayOccurrence | null {
  const solar =
    def.calendar === "solar"
      ? { day: def.day, month: def.month, year }
      : lunarToSolar({ day: def.day, month: def.month, year, leap: false });
  if (!solar) return null;
  return {
    def,
    solar,
    lunar: solarToLunar(solar),
    weekday: weekdayOf(solar),
    daysUntil: diffDays(today, solar),
  };
}

export const holidayService = {
  /** All fixed holidays whose solar date falls in the given year.
   * Lunar holidays of lunar year Y-1 can land in January/February of
   * solar year Y (e.g. Ông Táo), so both lunar years are scanned and
   * filtered by the resulting solar year. */
  holidaysInYear(
    year: number,
    today: SolarDate = todayInVietnam(),
  ): HolidayOccurrence[] {
    const results: HolidayOccurrence[] = [];
    for (const def of HOLIDAYS) {
      const years = def.calendar === "solar" ? [year] : [year - 1, year];
      for (const candidateYear of years) {
        const occurrence = occurrenceInYear(def, candidateYear, today);
        if (occurrence && occurrence.solar.year === year) {
          results.push(occurrence);
        }
      }
    }
    return results.sort((a, b) => diffDays(b.solar, a.solar));
  },

  /** Next upcoming holiday on or after today. */
  nextHoliday(today: SolarDate = todayInVietnam()): HolidayOccurrence {
    const upcoming = [
      ...this.holidaysInYear(today.year, today),
      ...this.holidaysInYear(today.year + 1, today),
    ]
      .filter((item) => item.daysUntil >= 0)
      .sort((a, b) => a.daysUntil - b.daysUntil);
    const next = upcoming[0];
    if (!next) throw new Error("Cannot compute next holiday");
    return next;
  },
};
