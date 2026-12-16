import { napAmOf, yearCanChi } from "@/lib/calendar/canchi";
import {
  addDays,
  diffDays,
  isValidSolarDate,
  lunarToSolar,
  solarToLunar,
} from "@/lib/calendar/lunar";
import type { CanChi, LunarDate, SolarDate } from "@/lib/calendar/types";

/**
 * Age business logic (pure functions, no UI).
 * Lunar data comes from the real UTC+7 algorithm — never mock data.
 * Can Chi / nạp âm / tuổi mụ are vạn niên reference information.
 */
export interface AgeResult {
  birth: SolarDate;
  today: SolarDate;
  /** Exact solar age. */
  years: number;
  months: number;
  days: number;
  totalDays: number;
  /** Lunar birth date and birth-year Can Chi (by lunar year). */
  lunarBirth: LunarDate;
  birthYearCanChi: CanChi;
  napAm: string;
  /** Tuổi mụ: current lunar year − birth lunar year + 1. */
  tuoiMu: number;
  /** Age counted by lunar years (current − birth lunar year). */
  lunarYearAge: number;
  nextSolarBirthday: SolarDate;
  daysToSolarBirthday: number;
  nextLunarBirthday: SolarDate | null;
  daysToLunarBirthday: number | null;
}

function compare(a: SolarDate, b: SolarDate): number {
  return diffDays(b, a);
}

/** Same month/day in another year; 29/02 falls back to 28/02. */
function anniversaryInYear(date: SolarDate, year: number): SolarDate {
  const candidate = { day: date.day, month: date.month, year };
  return isValidSolarDate(candidate) ? candidate : { day: 28, month: 2, year };
}

export function calculateAge(birth: SolarDate, today: SolarDate): AgeResult {
  if (compare(birth, today) > 0) {
    throw new Error("Ngày sinh không thể ở tương lai");
  }
  let years = today.year - birth.year;
  let anchor = anniversaryInYear(birth, birth.year + years);
  if (compare(anchor, today) > 0) {
    years -= 1;
    anchor = anniversaryInYear(birth, birth.year + years);
  }
  let months = 0;
  let cursor = anchor;
  for (;;) {
    const nextMonth = cursor.month === 12 ? 1 : cursor.month + 1;
    const nextYear = cursor.month === 12 ? cursor.year + 1 : cursor.year;
    const day = Math.min(
      cursor.day,
      [31, isValidSolarDate({ day: 29, month: 2, year: nextYear }) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][nextMonth - 1] ?? 31,
    );
    const candidate = { day, month: nextMonth, year: nextYear };
    if (compare(candidate, today) > 0) break;
    cursor = candidate;
    months += 1;
    if (months >= 11) break;
  }
  const days = diffDays(cursor, today);

  const lunarBirth = solarToLunar(birth);
  const lunarToday = solarToLunar(today);
  const birthYearCanChi = yearCanChi(lunarBirth.year);

  let nextSolarBirthday = anniversaryInYear(birth, today.year);
  if (compare(nextSolarBirthday, today) < 0) {
    nextSolarBirthday = anniversaryInYear(birth, today.year + 1);
  }

  let nextLunarBirthday: SolarDate | null = null;
  for (const lunarYear of [lunarToday.year, lunarToday.year + 1]) {
    const candidate =
      lunarToSolar({ ...lunarBirth, year: lunarYear }) ??
      // Birth in a leap month: fall back to the regular month.
      lunarToSolar({ ...lunarBirth, year: lunarYear, leap: false });
    if (candidate && compare(candidate, today) >= 0) {
      nextLunarBirthday = candidate;
      break;
    }
  }

  return {
    birth,
    today,
    years,
    months,
    days,
    totalDays: diffDays(birth, today),
    lunarBirth,
    birthYearCanChi,
    napAm: napAmOf(birthYearCanChi),
    tuoiMu: lunarToday.year - lunarBirth.year + 1,
    lunarYearAge: lunarToday.year - lunarBirth.year,
    nextSolarBirthday,
    daysToSolarBirthday: diffDays(today, nextSolarBirthday),
    nextLunarBirthday,
    daysToLunarBirthday: nextLunarBirthday
      ? diffDays(today, nextLunarBirthday)
      : null,
  };
}

/** Service-layer wrapper so the UI never imports logic directly. */
export const ageService = {
  calculate(birth: SolarDate, today: SolarDate): AgeResult {
    return calculateAge(birth, today);
  },
  /** Example used for server-rendered content and tests. */
  example(today: SolarDate): AgeResult {
    return calculateAge(addDays(today, -365), today);
  },
};
