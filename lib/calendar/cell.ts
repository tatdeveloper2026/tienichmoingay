import type { LunarDate, SolarDate } from "./types";
import { solarToLunar, weekdayOf } from "./lunar";
import { dayCanChi, trucOfDay } from "./canchi";
import {
  calendarEventFullLabel,
  calendarEventLabel,
  holidayDefsOf,
  holidaysOf,
} from "./holidays";
import { trucScore } from "./detail";

/**
 * Dense month-calendar cell data, shared by the month calendar
 * (homepage, /lich-am) and the 12 mini months on /lich-van-nien so
 * every calendar surface shows the same information per day:
 * solar day, lunar day, Can Chi of the day, holiday/event label and
 * a hoàng đạo / hắc đạo quality dot.
 *
 * Quality is a transparent vạn niên reference derived from the
 * existing trực-based "việc chung" score (lib/calendar/detail.ts):
 * score >= 70 → hoàng đạo, score <= 45 → hắc đạo, otherwise a
 * neutral day with no dot. It is reference information only, not a
 * scientific guarantee; the UI labels it "tham khảo".
 */
export type DayQuality = "hoang-dao" | "hac-dao" | "binh-thuong";

export const DAY_QUALITY_LABELS: Record<DayQuality, string> = {
  "hoang-dao": "Ngày hoàng đạo (tham khảo)",
  "hac-dao": "Ngày hắc đạo (tham khảo)",
  "binh-thuong": "Ngày bình thường (tham khảo)",
};

export interface CalendarCellInfo {
  solar: SolarDate;
  lunar: LunarDate;
  /** e.g. "Giáp Tý" */
  dayCanChiLabel: string;
  truc: string;
  /** Trực-based "việc chung" score, 0–100, +3 on mùng 1 / rằm. */
  score: number;
  quality: DayQuality;
  isSunday: boolean;
  isMung1: boolean;
  isRam: boolean;
  /** Named holiday/event or generic mùng 1 / ngày rằm, for the cell. */
  eventLabel: string | null;
  /** Full holiday name for wider cells; eventLabel is the short form. */
  eventFullLabel: string | null;
  /** All holiday names incl. generic mùng 1 / rằm, for aria/detail. */
  holidayNames: string[];
  /** Statutory public holiday — solar number shown red like Sunday. */
  isMajorHoliday: boolean;
}

export function dayQualityOf(score: number): DayQuality {
  if (score >= 70) return "hoang-dao";
  if (score <= 45) return "hac-dao";
  return "binh-thuong";
}

export function calendarCellInfo(solar: SolarDate): CalendarCellInfo {
  const lunar = solarToLunar(solar);
  const truc = trucOfDay(solar, lunar);
  const isMung1 = lunar.day === 1;
  const isRam = lunar.day === 15;
  const score = Math.min(
    100,
    trucScore(truc, "viec-chung") + (isMung1 || isRam ? 3 : 0),
  );
  const defs = holidayDefsOf(solar, lunar);
  return {
    solar,
    lunar,
    dayCanChiLabel: dayCanChi(solar).label,
    truc,
    score,
    quality: dayQualityOf(score),
    isSunday: weekdayOf(solar) === 0,
    isMung1,
    isRam,
    eventLabel: calendarEventLabel(solar, lunar),
    eventFullLabel: calendarEventFullLabel(solar, lunar),
    holidayNames: holidaysOf(solar, lunar),
    isMajorHoliday: defs.some((def) => def.statutory),
  };
}

/** Full spoken description of a cell for aria-label. */
export function calendarCellAriaLabel(
  info: CalendarCellInfo,
  solarLabel: string,
  extra: string[] = [],
): string {
  const parts = [
    solarLabel,
    `âm lịch ${info.lunar.day}/${info.lunar.month}${info.lunar.leap ? " nhuận" : ""}`,
    `ngày ${info.dayCanChiLabel}`,
    `trực ${info.truc}`,
    DAY_QUALITY_LABELS[info.quality].replace(" (tham khảo)", " tham khảo"),
  ];
  if (info.isMung1) parts.push("mùng 1");
  if (info.isRam) parts.push("ngày rằm");
  for (const name of info.holidayNames) {
    if (name !== "Mùng 1" && name !== "Ngày rằm") parts.push(name);
  }
  parts.push(...extra);
  return parts.join(", ");
}
