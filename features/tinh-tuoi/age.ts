import { napAmOf, yearCanChi } from "@/lib/calendar/canchi";
import {
  addDays,
  diffDays,
  isValidSolarDate,
  lunarToSolar,
  solarToLunar,
} from "@/lib/calendar/lunar";
import type { CanChi, LunarDate, SolarDate } from "@/lib/calendar/types";
import { elapsedYmd } from "@/lib/calendar/duration";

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
  const { years, months, days } = elapsedYmd(birth, today);

  const lunarBirth = solarToLunar(birth);
  const lunarToday = solarToLunar(today);
  const birthYearCanChi = yearCanChi(lunarBirth.year);

  let nextSolarBirthday = anniversaryInYear(birth, today.year);
  if (compare(nextSolarBirthday, today) < 0) {
    nextSolarBirthday = anniversaryInYear(birth, today.year + 1);
  }

  let nextLunarBirthday: SolarDate | null = null;
  for (const lunarYear of [lunarToday.year, lunarToday.year + 1]) {
    // Birthdays are kept in the regular month (a leap-month birth is
    // celebrated in the regular month of the same number); a day 30
    // birth falls back to day 29 when that month has only 29 days.
    const candidate =
      lunarToSolar({ ...lunarBirth, year: lunarYear, leap: false }) ??
      lunarToSolar({ day: 29, month: lunarBirth.month, year: lunarYear, leap: false });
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
