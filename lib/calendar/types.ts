/** Calendar domain types. All dates are plain calendar dates (no time-of-day)
 * in the Vietnam timezone (UTC+7) unless stated otherwise. */

export interface SolarDate {
  day: number;
  month: number; // 1-12
  year: number;
}

export interface LunarDate {
  day: number; // 1-30
  month: number; // 1-12
  year: number;
  leap: boolean;
}

export interface CanChi {
  can: string;
  chi: string;
  label: string; // e.g. "Bính Ngọ"
  canIndex: number; // 0-9
  chiIndex: number; // 0-11
}

export interface HourInfo {
  chi: string;
  canChi: string;
  range: string; // e.g. "23:00–01:00"
  hoangDao: boolean;
}

/** Thần trực nhật of a day (12 thần Hoàng Đạo / Hắc Đạo). */
export interface ThanNhat {
  /** e.g. "Thanh Long" */
  name: string;
  hoangDao: boolean;
}

export interface DayDetail {
  solar: SolarDate;
  lunar: LunarDate;
  weekday: number; // 0 = Sunday
  weekdayLabel: string;
  yearCanChi: CanChi;
  monthCanChi: CanChi;
  dayCanChi: CanChi;
  napAm: string; // ngũ hành nạp âm of the day Can Chi
  truc: string;
  /** Thần trực nhật: decides ngày hoàng đạo / hắc đạo. */
  than: ThanNhat;
  solarTerm: string;
  hours: HourInfo[];
  hoangDaoHours: HourInfo[];
  hacDaoHours: HourInfo[];
  holidays: string[];
  moonPhaseLabel: string;
  moonIllumination: number; // 0-1
}

export interface LunarMonthInfo {
  month: number;
  leap: boolean;
  days: number; // 29 or 30
  firstSolar: SolarDate; // mùng 1
  fullMoonSolar: SolarDate; // rằm (15)
}

export interface LunarYearInfo {
  year: number;
  canChi: CanChi;
  napAm: string;
  tet: SolarDate; // mùng 1 Tết (1/1 âm lịch)
  leapMonth: number | null;
  totalDays: number;
  months: LunarMonthInfo[];
}

export type GoodDayPurpose =
  | "cuoi-hoi"
  | "khai-truong"
  | "dong-tho"
  | "xuat-hanh"
  | "ky-ket"
  | "viec-chung";

export interface GoodDay {
  detail: DayDetail;
  score: number; // 0-100, transparent trực-based scoring
  reasons: string[];
}
