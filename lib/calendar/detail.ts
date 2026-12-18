import type { DayDetail, GoodDay, GoodDayPurpose, SolarDate } from "./types";
import {
  addDays,
  lunarToSolar,
  solarToLunar,
  todayInVietnam,
  weekdayOf,
} from "./lunar";
import {
  dayCanChi,
  hoursOfDay,
  monthCanChi,
  napAmOf,
  trucOfDay,
  yearCanChi,
} from "./canchi";
import { solarTermOf } from "./solar-terms";
import { thanLabel, thanOfDay } from "./than";
import { holidaysOf } from "./holidays";
import { WEEKDAYS } from "./format";

const MOON_PHASES = [
  "Trăng non", "Trăng lưỡi liềm đầu tháng", "Trăng bán nguyệt đầu tháng",
  "Trăng khuyết đầu tháng", "Trăng tròn", "Trăng khuyết cuối tháng",
  "Trăng bán nguyệt cuối tháng", "Trăng lưỡi liềm cuối tháng",
] as const;

/** Full vạn niên detail for one solar date. */
export function dayDetail(solar: SolarDate): DayDetail {
  const lunar = solarToLunar(solar);
  const weekday = weekdayOf(solar);
  const hours = hoursOfDay(solar);
  const phaseIndex = Math.floor(((lunar.day - 1) / 29.53) * 8) % 8;
  return {
    solar,
    lunar,
    weekday,
    weekdayLabel: WEEKDAYS[weekday] ?? "",
    yearCanChi: yearCanChi(lunar.year),
    monthCanChi: monthCanChi(lunar),
    dayCanChi: dayCanChi(solar),
    napAm: napAmOf(dayCanChi(solar)),
    truc: trucOfDay(solar),
    than: thanOfDay(solar),
    solarTerm: solarTermOf(solar),
    hours,
    hoangDaoHours: hours.filter((h) => h.hoangDao),
    hacDaoHours: hours.filter((h) => !h.hoangDao),
    holidays: holidaysOf(solar, lunar),
    moonPhaseLabel: MOON_PHASES[phaseIndex] ?? "",
    moonIllumination: (1 - Math.cos((2 * Math.PI * (lunar.day - 1)) / 29.53)) / 2,
  };
}

export function todayDetail(): DayDetail {
  return dayDetail(todayInVietnam());
}

/** Next Tết (mùng 1 tháng Giêng) on or after the given date. */
export function nextTet(from: SolarDate = todayInVietnam()): {
  date: SolarDate;
  lunarYear: number;
} {
  const lunar = solarToLunar(from);
  for (const year of [lunar.year, lunar.year + 1]) {
    const tet = lunarToSolar({ day: 1, month: 1, year, leap: false });
    if (!tet) continue;
    const passed =
      tet.year < from.year ||
      (tet.year === from.year &&
        (tet.month < from.month ||
          (tet.month === from.month && tet.day < from.day)));
    if (!passed) return { date: tet, lunarYear: year };
  }
  throw new Error("Cannot compute next Tết");
}

export interface TetMilestones {
  /** 23 tháng Chạp (regular month 12) of the previous lunar year. */
  ongTao: SolarDate;
  /** Last day of the year before Tết (29 or 30 tháng Chạp). */
  giaoThua: SolarDate;
  /** Lunar day number of giao thừa: 29 or 30. */
  giaoThuaLunarDay: number;
  tet: SolarDate;
  ramThangGieng: SolarDate;
}

/**
 * Key dates around Tết of a lunar year, computed from the lunar
 * calendar (tháng Chạp can have 29 or 30 days, so Ông Táo is not
 * always Tết − 7).
 */
export function tetMilestones(lunarYear: number): TetMilestones {
  const tet = lunarToSolar({ day: 1, month: 1, year: lunarYear, leap: false });
  const ongTao = lunarToSolar({ day: 23, month: 12, year: lunarYear - 1, leap: false });
  const ram = lunarToSolar({ day: 15, month: 1, year: lunarYear, leap: false });
  if (!tet || !ongTao || !ram) {
    throw new Error(`Cannot compute Tết milestones for lunar year ${lunarYear}`);
  }
  const giaoThua = addDays(tet, -1);
  return {
    ongTao,
    giaoThua,
    giaoThuaLunarDay: solarToLunar(giaoThua).day,
    tet,
    ramThangGieng: ram,
  };
}

/** Upcoming rằm (15) and mùng 1 (1) milestones. */
export function upcomingRamMung1(
  from: SolarDate = todayInVietnam(),
  count = 12,
): DayDetail[] {
  const results: DayDetail[] = [];
  let cursor = from;
  let guard = 0;
  while (results.length < count && guard < 800) {
    const lunar = solarToLunar(cursor);
    if (lunar.day === 1 || lunar.day === 15) {
      results.push(dayDetail(cursor));
    }
    cursor = addDays(cursor, 1);
    guard += 1;
  }
  return results;
}

/**
 * Transparent good-day scoring based on trực ngày, as in the preview
 * (upcomingGoodDays additionally requires a hoàng đạo day).
 * This is vạn niên reference information, not a scientific guarantee;
 * the UI states that explicitly wherever scores are shown.
 */
const TRUC_SCORES: Record<GoodDayPurpose, Record<string, number>> = {
  "cuoi-hoi": { "Thành": 95, "Khai": 90, "Định": 85, "Mãn": 80, "Kiến": 70, "Bình": 65, "Thu": 55, "Trừ": 45, "Chấp": 40, "Nguy": 30, "Bế": 25, "Phá": 15 },
  "khai-truong": { "Khai": 95, "Thành": 90, "Mãn": 85, "Kiến": 80, "Định": 75, "Thu": 70, "Bình": 60, "Trừ": 50, "Chấp": 40, "Nguy": 30, "Bế": 20, "Phá": 15 },
  "dong-tho": { "Định": 95, "Thành": 90, "Khai": 85, "Mãn": 80, "Kiến": 75, "Bình": 65, "Chấp": 55, "Thu": 50, "Trừ": 40, "Nguy": 30, "Bế": 25, "Phá": 10 },
  "xuat-hanh": { "Khai": 95, "Kiến": 85, "Thành": 85, "Định": 75, "Mãn": 70, "Bình": 65, "Thu": 55, "Trừ": 50, "Chấp": 40, "Nguy": 35, "Bế": 20, "Phá": 15 },
  "ky-ket": { "Thành": 95, "Định": 90, "Khai": 85, "Mãn": 80, "Thu": 75, "Kiến": 70, "Bình": 65, "Chấp": 50, "Trừ": 40, "Nguy": 30, "Bế": 25, "Phá": 10 },
  "viec-chung": { "Thành": 90, "Khai": 88, "Định": 82, "Mãn": 78, "Kiến": 72, "Bình": 68, "Thu": 60, "Trừ": 48, "Chấp": 42, "Nguy": 32, "Bế": 25, "Phá": 15 },
};

export const PURPOSE_LABELS: Record<GoodDayPurpose, string> = {
  "cuoi-hoi": "Cưới hỏi",
  "khai-truong": "Khai trương",
  "dong-tho": "Động thổ",
  "xuat-hanh": "Xuất hành",
  "ky-ket": "Ký kết / mua xe / mua nhà",
  "viec-chung": "Việc chung",
};

/** Base trực score for a purpose, before mùng 1 / rằm adjustment. */
export function trucScore(truc: string, purpose: GoodDayPurpose): number {
  return TRUC_SCORES[purpose][truc] ?? 50;
}

export function scoreDay(detail: DayDetail, purpose: GoodDayPurpose): GoodDay {
  const base = trucScore(detail.truc, purpose);
  const reasons = [`Trực ${detail.truc}`];
  let score = base;
  if (detail.lunar.day === 1 || detail.lunar.day === 15) {
    score += 3;
    reasons.push(detail.lunar.day === 1 ? "Mùng 1" : "Ngày rằm");
  }
  reasons.push(thanLabel(detail.than));
  if (detail.holidays.length > 0) {
    reasons.push(detail.holidays.join(", "));
  }
  return { detail, score: Math.min(100, score), reasons };
}

/**
 * "Ngày tốt" for a purpose: a hoàng đạo day (12 thần, see than.ts) whose
 * trực score reaches minScore. VN calendar sites list good days as
 * hoàng đạo days first and then weigh trực; the trực score alone would
 * also return hắc đạo days, contradicting the calendar dot.
 */
export function isGoodDay(scored: GoodDay, minScore = 70): boolean {
  return scored.detail.than.hoangDao && scored.score >= minScore;
}

export function upcomingGoodDays(
  purpose: GoodDayPurpose,
  days: number,
  from: SolarDate = todayInVietnam(),
  minScore = 70,
): GoodDay[] {
  const results: GoodDay[] = [];
  for (let i = 0; i < days; i += 1) {
    const scored = scoreDay(dayDetail(addDays(from, i)), purpose);
    if (isGoodDay(scored, minScore)) results.push(scored);
  }
  return results;
}
