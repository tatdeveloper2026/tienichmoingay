import type { LunarDate, SolarDate } from "./types";
import { solarToLunar, weekdayOf } from "./lunar";
import { dayCanChi, trucOfDay } from "./canchi";
import {
  calendarEventFullLabel,
  calendarEventLabel,
  holidayDefsOf,
  holidaysOf,
} from "./holidays";
import { thanOfDay } from "./than";

/**
 * Dense month-calendar cell data, shared by the month calendar
 * (homepage, /lich-am) and the 12 mini months on /lich-van-nien so
 * every calendar surface shows the same information per day:
 * solar day, lunar day, Can Chi of the day, holiday/event label and
 * a hoàng đạo / hắc đạo dot.
 *
 * Hoàng đạo / hắc đạo follows the 12 thần trực nhật (Thanh Long, Minh
 * Đường, … see lib/calendar/than.ts) like Vietnamese lịch vạn niên
 * sites, so every day is one or the other. It is reference
 * information only; the UI labels it "tham khảo".
 */
export type DayQuality = "hoang-dao" | "hac-dao";

export interface CalendarCellInfo {
  solar: SolarDate;
  lunar: LunarDate;
  /** e.g. "Giáp Tý" */
  dayCanChiLabel: string;
  truc: string;
  /** Thần trực nhật, e.g. "Thanh Long". */
  than: string;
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

/** "Ngày Thanh Long hoàng đạo (tham khảo)" for titles / aria. */
export function cellQualityLabel(info: CalendarCellInfo): string {
  return `Ngày ${info.than} ${info.quality === "hoang-dao" ? "hoàng đạo" : "hắc đạo"} (tham khảo)`;
}

export function calendarCellInfo(solar: SolarDate): CalendarCellInfo {
  const lunar = solarToLunar(solar);
  const truc = trucOfDay(solar);
  const isMung1 = lunar.day === 1;
  const isRam = lunar.day === 15;
  const than = thanOfDay(solar);
  const defs = holidayDefsOf(solar, lunar);
  return {
    solar,
    lunar,
    dayCanChiLabel: dayCanChi(solar).label,
    truc,
    than: than.name,
    quality: than.hoangDao ? "hoang-dao" : "hac-dao",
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
    cellQualityLabel(info).replace("Ngày", "ngày").replace(" (tham khảo)", " tham khảo"),
  ];
  if (info.isMung1) parts.push("mùng 1");
  if (info.isRam) parts.push("ngày rằm");
  for (const name of info.holidayNames) {
    if (name !== "Mùng 1" && name !== "Ngày rằm") parts.push(name);
  }
  parts.push(...extra);
  return parts.join(", ");
}
