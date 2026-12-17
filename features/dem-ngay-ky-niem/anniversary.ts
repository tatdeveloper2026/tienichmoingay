import {
  addDays,
  diffDays,
  isValidSolarDate,
  solarToLunar,
} from "@/lib/calendar/lunar";
import type { LunarDate, SolarDate } from "@/lib/calendar/types";
import { elapsedYmd } from "@/lib/calendar/duration";

/**
 * Anniversary-counting business logic (pure functions, no UI).
 * Lunar dates use the real UTC+7 algorithm — never mock data.
 */
export const ANNIVERSARY_MILESTONES = [
  100, 200, 365, 500, 1000, 2000, 3000, 5000, 10000,
] as const;

export interface Milestone {
  days: number;
  date: SolarDate;
  lunar: LunarDate;
  passed: boolean;
  daysUntil: number;
}

export interface AnniversaryResult {
  start: SolarDate;
  today: SolarDate;
  /** Signed days from start to today (negative if start is future). */
  elapsedDays: number;
  /** Inclusive count used by many couples: start day = day 1. */
  inclusiveDays: number;
  years: number;
  months: number;
  days: number;
  nextAnniversary: SolarDate;
  daysToNextAnniversary: number;
  /** Which anniversary number comes next (1 = first year). */
  nextAnniversaryNumber: number;
  milestones: Milestone[];
  nextMilestone: Milestone | null;
  startLunar: LunarDate;
}

function anniversaryInYear(date: SolarDate, year: number): SolarDate {
  const candidate = { day: date.day, month: date.month, year };
  // 29/02 anniversaries fall on 28/02 in non-leap years.
  return isValidSolarDate(candidate) ? candidate : { day: 28, month: 2, year };
}

export function calculateAnniversary(
  start: SolarDate,
  today: SolarDate,
): AnniversaryResult {
  const elapsedDays = diffDays(start, today);

  // Whole years/months/days elapsed (0 when start is in the future).
  const { years, months, days } = elapsedYmd(start, today);

  let nextAnniversary = anniversaryInYear(start, today.year);
  if (diffDays(today, nextAnniversary) < 0) {
    nextAnniversary = anniversaryInYear(start, today.year + 1);
  }

  const milestones: Milestone[] = ANNIVERSARY_MILESTONES.map((milestoneDays) => {
    const date = addDays(start, milestoneDays);
    return {
      days: milestoneDays,
      date,
      lunar: solarToLunar(date),
      passed: diffDays(date, today) >= 0,
      daysUntil: diffDays(today, date),
    };
  });

  return {
    start,
    today,
    elapsedDays,
    inclusiveDays: elapsedDays + 1,
    years,
    months,
    days,
    nextAnniversary,
    daysToNextAnniversary: diffDays(today, nextAnniversary),
    nextAnniversaryNumber: Math.max(1, nextAnniversary.year - start.year),
    milestones,
    nextMilestone: milestones.find((m) => !m.passed) ?? null,
    startLunar: solarToLunar(start),
  };
}

/** Service-layer wrapper so the UI never imports logic directly. */
export const anniversaryService = {
  calculate(start: SolarDate, today: SolarDate): AnniversaryResult {
    return calculateAnniversary(start, today);
  },
};
