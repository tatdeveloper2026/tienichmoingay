import type { LunarDate, SolarDate } from "./types";

export const WEEKDAYS = [
  "Chủ nhật", "Thứ hai", "Thứ ba", "Thứ tư",
  "Thứ năm", "Thứ sáu", "Thứ bảy",
] as const;

export const WEEKDAYS_SHORT = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"] as const;

export function pad2(value: number): string {
  return String(value).padStart(2, "0");
}

export function formatSolar(solar: SolarDate): string {
  return `${pad2(solar.day)}/${pad2(solar.month)}/${solar.year}`;
}

export function formatSolarLong(solar: SolarDate, weekday: number): string {
  return `${WEEKDAYS[weekday] ?? ""}, ngày ${solar.day} tháng ${solar.month} năm ${solar.year}`;
}

export function formatLunar(lunar: LunarDate): string {
  return `${lunar.day}/${lunar.month}${lunar.leap ? " nhuận" : ""}/${lunar.year}`;
}

export function formatLunarLong(lunar: LunarDate): string {
  return `Ngày ${lunar.day} tháng ${lunar.month}${lunar.leap ? " nhuận" : ""} năm ${lunar.year} âm lịch`;
}

/** ISO date (yyyy-mm-dd) for <input type="date"> values. */
export function toIsoDate(solar: SolarDate): string {
  return `${solar.year}-${pad2(solar.month)}-${pad2(solar.day)}`;
}

export function parseIsoDate(value: string): SolarDate | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;
  return {
    year: Number(match[1]),
    month: Number(match[2]),
    day: Number(match[3]),
  };
}
