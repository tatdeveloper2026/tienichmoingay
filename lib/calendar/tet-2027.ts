import { napAmOf, yearCanChi } from "./canchi";
import { dayPath, dayVerdict as dayVerdictOf, lunarPhrase } from "./day-page";
import { dayDetail } from "./detail";
import { formatSolar, WEEKDAYS } from "./format";
import { addDays, diffDays, lunarToSolar, solarToLunar, weekdayOf } from "./lunar";
import type { SolarDate } from "./types";
import { zodiacOf } from "./zodiac";

/**
 * Dữ liệu 2 trang Tết 2027: lịch nghỉ Tết (theo thông báo của Bộ Nội vụ) và
 * "năm 2027 là năm con gì". Ngày âm, thứ, Can Chi đều tính bằng bộ lịch của site.
 */

// ---------- Lịch nghỉ Tết Đinh Mùi 2027 ----------

/** Thông báo 11483/TB-BNV ngày 09/10/2026 (theo báo chí đưa tin). */
export const TET_2027_NOTICE = {
  number: "11483/TB-BNV",
  date: "09/10/2026",
  start: { day: 4, month: 2, year: 2027 } satisfies SolarDate,
  end: { day: 10, month: 2, year: 2027 } satisfies SolarDate,
  backToWork: { day: 11, month: 2, year: 2027 } satisfies SolarDate,
};

export const TET_2027_SOURCES = [
  { name: "Tạp chí Công Thương", url: "https://tapchicongthuong.vn/chinh-thuc-thong-bao-lich-nghi-tet-nguyen-dan-dinh-mui--nghi-le-quoc-khanh-nam-2027-561776.htm" },
  { name: "Báo Lao Động", url: "https://laodong.vn/thoi-su/chot-nghi-7-ngay-dip-tet-nguyen-dan-nam-2027-nghi-quoc-khanh-4-ngay-1766153.ldo" },
  { name: "Báo Dân trí", url: "https://dantri.com.vn/noi-vu/chinh-thuc-chot-nghi-tet-nguyen-dan-2027-keo-dai-7-ngay-lien-tiep-20260919232245866.htm" },
] as const;

export interface HolidayRow {
  solar: SolarDate;
  solarText: string;
  weekday: string;
  lunarText: string;
  note: string;
  href: string;
}

function weekdayName(solar: SolarDate): string {
  return WEEKDAYS[weekdayOf(solar)] ?? "";
}

function noteFor(solar: SolarDate): string {
  const lunar = solarToLunar(solar);
  const weekend = [0, 6].includes(weekdayOf(solar));
  if (lunar.month === 1 && lunar.day === 1) return weekend ? "Mùng 1 Tết (trùng nghỉ hằng tuần — được nghỉ bù)" : "Mùng 1 Tết";
  const nextDay = solarToLunar(addDays(solar, 1));
  if (nextDay.month === 1 && nextDay.day === 1) return "Giao thừa (cuối năm Bính Ngọ)";
  if (weekend) return "Nghỉ hằng tuần — được nghỉ bù";
  return "Nghỉ Tết";
}

export function tet2027HolidayRows(): HolidayRow[] {
  const { start, end } = TET_2027_NOTICE;
  const count = diffDays(start, end) + 1;
  return Array.from({ length: count }, (_, i) => {
    const solar = addDays(start, i);
    return {
      solar,
      solarText: formatSolar(solar),
      weekday: weekdayName(solar),
      lunarText: lunarPhrase(dayDetail(solar)).replace(/^ngày /, "").replace(/ năm .*$/, ""),
      note: noteFor(solar),
      href: dayPath(solar),
    };
  });
}

export function solarWithWeekday(solar: SolarDate): string {
  return `${weekdayName(solar)} ${formatSolar(solar)}`;
}

/** Các ngày lễ khác năm 2027 (chỉ ngày + thứ; nghỉ bù theo thông báo từng dịp). */
export function otherHolidays2027(): Array<{ name: string; text: string }> {
  const gioTo = lunarToSolar({ day: 10, month: 3, year: 2027, leap: false });
  const list: Array<{ name: string; date: SolarDate | null; extra?: string }> = [
    { name: "Tết Dương lịch", date: { day: 1, month: 1, year: 2027 } },
    { name: "Giỗ Tổ Hùng Vương (10/3 âm)", date: gioTo },
    { name: "Ngày Giải phóng miền Nam", date: { day: 30, month: 4, year: 2027 } },
    { name: "Quốc tế Lao động", date: { day: 1, month: 5, year: 2027 } },
    { name: "Quốc khánh", date: { day: 2, month: 9, year: 2027 }, extra: "công chức nghỉ 4 ngày, thứ Năm 02/09 → hết Chủ nhật 05/09/2027 (cùng thông báo)" },
  ];
  return list
    .filter((x): x is { name: string; date: SolarDate; extra?: string } => x.date !== null)
    .map((x) => ({ name: x.name, text: `${solarWithWeekday(x.date)}${x.extra ? ` — ${x.extra}` : ""}` }));
}

// ---------- Năm 2027 là năm con gì ----------

export const YEAR_2027 = 2027;

export function year2027Info() {
  const canChi = yearCanChi(YEAR_2027);
  const napAm = napAmOf(canChi);
  const tet = lunarToSolar({ day: 1, month: 1, year: YEAR_2027, leap: false });
  const nextTet = lunarToSolar({ day: 1, month: 1, year: YEAR_2027 + 1, leap: false });
  const lastDay = nextTet ? addDays(nextTet, -1) : null;
  return {
    canChi: canChi.label,
    can: canChi.can,
    chi: canChi.chi,
    animal: zodiacOf(canChi.chiIndex).animal,
    napAm,
    tet,
    lastDay,
  };
}

/** Quan hệ địa chi với Mùi (dân gian): tam hợp, lục hợp, lục xung, tương hại, tam hình. */
export const MUI_RELATIONS = {
  tamHop: ["Hợi", "Mão", "Mùi"],
  lucHop: "Ngọ",
  lucXung: "Sửu",
  tuongHai: "Tý",
  tamHinh: ["Sửu", "Tuất", "Mùi"],
} as const;

/** Nhóm tam hợp → 3 năm tam tai (chi năm). */
export const TAM_TAI: ReadonlyArray<{ group: readonly string[]; years: readonly string[] }> = [
  { group: ["Thân", "Tý", "Thìn"], years: ["Dần", "Mão", "Thìn"] },
  { group: ["Dần", "Ngọ", "Tuất"], years: ["Thân", "Dậu", "Tuất"] },
  { group: ["Tỵ", "Dậu", "Sửu"], years: ["Hợi", "Tý", "Sửu"] },
  { group: ["Hợi", "Mão", "Mùi"], years: ["Tỵ", "Ngọ", "Mùi"] },
];

/** Các nhóm tuổi gặp tam tai trong năm có chi `yearChi`. */
export function tamTaiGroupsOf(yearChi: string): readonly string[] {
  return TAM_TAI.find((t) => t.years.includes(yearChi))?.group ?? [];
}

/** Các năm sinh tuổi Mùi gần đây, kèm nạp âm và tuổi mụ năm 2027. */
export function muiBirthYears(): Array<{ year: number; canChi: string; napAm: string; tuoiMu: number }> {
  const out: Array<{ year: number; canChi: string; napAm: string; tuoiMu: number }> = [];
  for (let y = 1943; y <= YEAR_2027; y += 12) {
    const cc = yearCanChi(y);
    out.push({ year: y, canChi: cc.label, napAm: napAmOf(cc), tuoiMu: YEAR_2027 - y + 1 });
  }
  return out;
}


// ---------- Cúng ông Công ông Táo 2027 (23 tháng Chạp năm Bính Ngọ) ----------

export interface OngTaoDay {
  solar: SolarDate;
  solarText: string;
  weekday: string;
  lunarDay: number;
  verdict: string;
  reason: string;
  /** Giờ hoàng đạo ban ngày (05:00–19:00), dễ cúng nhất. */
  dayHours: string[];
  allHours: string[];
  href: string;
  main: boolean;
}

/** Các ngày 20 → 23 tháng Chạp năm Bính Ngọ (nhiều nhà cúng sớm vài ngày). */
export function ongTaoDays(): OngTaoDay[] {
  const main = lunarToSolar({ day: 23, month: 12, year: 2026, leap: false });
  if (!main) return [];
  return [-3, -2, -1, 0].map((offset) => {
    const solar = addDays(main, offset);
    const d = dayDetail(solar);
    const v = dayVerdictOf(d);
    const fmt = (h: { chi: string; range: string }) => `${h.chi} (${h.range})`;
    return {
      solar,
      solarText: formatSolar(solar),
      weekday: weekdayName(solar),
      lunarDay: d.lunar.day,
      verdict: v.label,
      reason: v.reason,
      dayHours: d.hoangDaoHours
        .filter((h) => {
          const start = Number(h.range.slice(0, 2));
          return start >= 5 && start < 19;
        })
        .map(fmt),
      allHours: d.hoangDaoHours.map(fmt),
      href: dayPath(solar),
      main: offset === 0,
    };
  });
}
