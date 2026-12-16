import type { SolarDate } from "./types";
import { addDays, diffDays } from "./lunar";

/**
 * 24 tiết khí from the Sun's apparent ecliptic longitude (Meeus,
 * low-precision formula, accurate to ~0.01° — enough to place term
 * start dates correctly in Vietnam time).
 */

export const SOLAR_TERMS = [
  "Xuân Phân", "Thanh Minh", "Cốc Vũ", "Lập Hạ", "Tiểu Mãn", "Mang Chủng",
  "Hạ Chí", "Tiểu Thử", "Đại Thử", "Lập Thu", "Xử Thử", "Bạch Lộ",
  "Thu Phân", "Hàn Lộ", "Sương Giáng", "Lập Đông", "Tiểu Tuyết", "Đại Tuyết",
  "Đông Chí", "Tiểu Hàn", "Đại Hàn", "Lập Xuân", "Vũ Thủy", "Kinh Trập",
] as const;

/** Apparent longitude of the Sun (degrees, 0-360) at a UTC instant. */
export function sunApparentLongitude(date: Date): number {
  const jd = date.getTime() / 86400000 + 2440587.5;
  const t = (jd - 2451545.0) / 36525;
  const l0 = 280.46646 + t * (36000.76983 + 0.0003032 * t);
  const m = 357.52911 + t * (35999.05029 - 0.0001537 * t);
  const mRad = (m * Math.PI) / 180;
  const center =
    (1.914602 - t * (0.004817 + 0.000014 * t)) * Math.sin(mRad) +
    (0.019993 - 0.000101 * t) * Math.sin(2 * mRad) +
    0.000289 * Math.sin(3 * mRad);
  const trueLongitude = l0 + center;
  const omega = 125.04 - 1934.136 * t;
  const apparent =
    trueLongitude - 0.00569 - 0.00478 * Math.sin((omega * Math.PI) / 180);
  return ((apparent % 360) + 360) % 360;
}

/** Instant (UTC) of noon Vietnam time on a calendar date. */
function vietnamNoonUtc(solar: SolarDate): Date {
  return new Date(Date.UTC(solar.year, solar.month - 1, solar.day, 5, 0, 0));
}

/** Tiết khí in effect on a date (the most recently started term). */
export function solarTermOf(solar: SolarDate): string {
  const longitude = sunApparentLongitude(vietnamNoonUtc(solar));
  const index = Math.floor(longitude / 15) % 24;
  return SOLAR_TERMS[index] ?? "";
}

export interface SolarTermDate {
  name: string;
  date: SolarDate;
}

/** Start dates of all 24 tiết khí within a solar year (Vietnam time). */
export function solarTermsOfYear(year: number): SolarTermDate[] {
  const results: SolarTermDate[] = [];
  // Scan day by day; a term starts on the Vietnam date whose local
  // day contains the longitude crossing a multiple of 15°.
  let previous: SolarDate = { day: 31, month: 12, year: year - 1 };
  let previousIndex =
    Math.floor(sunApparentLongitude(vietnamNoonUtc(previous)) / 15) % 24;
  let cursor: SolarDate = { day: 1, month: 1, year };
  while (cursor.year === year) {
    const index =
      Math.floor(sunApparentLongitude(vietnamNoonUtc(cursor)) / 15) % 24;
    if (index !== previousIndex) {
      // The crossing happened between yesterday noon and today noon;
      // refine by checking the start of today (00:00 Vietnam).
      const startOfToday = new Date(
        Date.UTC(cursor.year, cursor.month - 1, cursor.day - 1, 17, 0, 0),
      );
      const indexAtStart =
        Math.floor(sunApparentLongitude(startOfToday) / 15) % 24;
      // If the new term is already in effect at 00:00 today, the
      // crossing happened yesterday (after yesterday noon).
      const startDate = indexAtStart === index ? previous : cursor;
      if (startDate.year === year) {
        results.push({ name: SOLAR_TERMS[index] ?? "", date: startDate });
      }
      previousIndex = index;
    }
    previous = cursor;
    cursor = addDays(cursor, 1);
    if (diffDays({ day: 1, month: 1, year }, cursor) > 366) break;
  }
  return results;
}
