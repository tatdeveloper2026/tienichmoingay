import type {
  DayDetail,
  GoodDay,
  GoodDayPurpose,
  LunarDate,
  LunarYearInfo,
  SolarDate,
} from "@/lib/calendar/types";
import {
  dayDetail,
  nextTet,
  tetMilestones,
  todayDetail,
  type TetMilestones,
  upcomingGoodDays,
  upcomingRamMung1,
} from "@/lib/calendar/detail";
import {
  leapMonthOfYear,
  lunarToSolar,
  lunarYearInfo,
  solarToLunar,
  todayInVietnam,
} from "@/lib/calendar/lunar";
import { solarTermsOfYear, type SolarTermDate } from "@/lib/calendar/solar-terms";

/**
 * Service layer between UI and calendar business logic.
 *
 * Today everything is computed locally by the astronomical algorithm
 * (real data, not mock). If a backend/API is added later, replace the
 * implementations here — pages and components keep the same contract.
 */
export const calendarService = {
  today(): SolarDate {
    return todayInVietnam();
  },
  /** Render instant (ms) — passed to client countdowns so hydration
   * reproduces the server HTML exactly. */
  nowMs(): number {
    return Date.now();
  },
  todayDetail(): DayDetail {
    return todayDetail();
  },
  dayDetail(solar: SolarDate): DayDetail {
    return dayDetail(solar);
  },
  solarToLunar(solar: SolarDate): LunarDate {
    return solarToLunar(solar);
  },
  lunarToSolar(lunar: LunarDate): SolarDate | null {
    return lunarToSolar(lunar);
  },
  leapMonthOfYear(year: number): number | null {
    return leapMonthOfYear(year);
  },
  lunarYear(year: number): LunarYearInfo {
    return lunarYearInfo(year);
  },
  solarTerms(year: number): SolarTermDate[] {
    return solarTermsOfYear(year);
  },
  nextTet(from?: SolarDate): { date: SolarDate; lunarYear: number } {
    return nextTet(from);
  },
  tetMilestones(lunarYear: number): TetMilestones {
    return tetMilestones(lunarYear);
  },
  upcomingRamMung1(count = 12): DayDetail[] {
    return upcomingRamMung1(todayInVietnam(), count);
  },
  upcomingGoodDays(purpose: GoodDayPurpose, days: number): GoodDay[] {
    return upcomingGoodDays(purpose, days);
  },
};
