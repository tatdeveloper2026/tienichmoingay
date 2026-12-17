import type { SolarDate } from "./types";
import { diffDays, isValidSolarDate } from "./lunar";

function daysInMonth(month: number, year: number): number {
  if (month === 2) {
    return isValidSolarDate({ day: 29, month: 2, year }) ? 29 : 28;
  }
  return [4, 6, 9, 11].includes(month) ? 30 : 31;
}

/** Add whole months, clamping the day to the end of the target month. */
export function addMonthsClamped(date: SolarDate, amount: number): SolarDate {
  const index = date.year * 12 + (date.month - 1) + amount;
  const year = Math.floor(index / 12);
  const month = index - year * 12 + 1;
  return { day: Math.min(date.day, daysInMonth(month, year)), month, year };
}

/**
 * Elapsed years / months / days from `from` to `to` (to ≥ from),
 * using the standard algorithm: the largest number of whole months
 * that, added to `from` (clamped to month end), does not pass `to`,
 * then the remaining days. 31/01 → 31/03 = 2 tháng 0 ngày;
 * 29/02/2000 → 29/03/2001 = 1 năm 1 tháng 0 ngày.
 */
export function elapsedYmd(
  from: SolarDate,
  to: SolarDate,
): { years: number; months: number; days: number } {
  if (diffDays(from, to) < 0) return { years: 0, months: 0, days: 0 };
  let totalMonths = (to.year - from.year) * 12 + (to.month - from.month);
  let anchor = addMonthsClamped(from, totalMonths);
  while (totalMonths > 0 && diffDays(anchor, to) < 0) {
    totalMonths -= 1;
    anchor = addMonthsClamped(from, totalMonths);
  }
  return {
    years: Math.floor(totalMonths / 12),
    months: totalMonths % 12,
    days: diffDays(anchor, to),
  };
}
