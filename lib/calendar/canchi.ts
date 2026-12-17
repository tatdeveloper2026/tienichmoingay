import type { CanChi, HourInfo, LunarDate, SolarDate } from "./types";
import { jdFromDate } from "./jd";
import { tietMonthChiIndex } from "./solar-terms";

export const CAN = [
  "Giáp", "Ất", "Bính", "Đinh", "Mậu",
  "Kỷ", "Canh", "Tân", "Nhâm", "Quý",
] as const;

export const CHI = [
  "Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ",
  "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi",
] as const;

export const CAN_ELEMENT = [
  "Mộc", "Mộc", "Hỏa", "Hỏa", "Thổ",
  "Thổ", "Kim", "Kim", "Thủy", "Thủy",
] as const;

export const CHI_ELEMENT = [
  "Thủy", "Thổ", "Mộc", "Mộc", "Thổ", "Hỏa",
  "Hỏa", "Thổ", "Kim", "Kim", "Thổ", "Thủy",
] as const;

/** Ngũ hành nạp âm for the 60 hoa giáp, in cycle order from Giáp Tý. */
export const NAP_AM: readonly string[] = [
  "Hải Trung Kim", "Hải Trung Kim", "Lư Trung Hỏa", "Lư Trung Hỏa",
  "Đại Lâm Mộc", "Đại Lâm Mộc", "Lộ Bàng Thổ", "Lộ Bàng Thổ",
  "Kiếm Phong Kim", "Kiếm Phong Kim", "Sơn Đầu Hỏa", "Sơn Đầu Hỏa",
  "Giản Hạ Thủy", "Giản Hạ Thủy", "Thành Đầu Thổ", "Thành Đầu Thổ",
  "Bạch Lạp Kim", "Bạch Lạp Kim", "Dương Liễu Mộc", "Dương Liễu Mộc",
  "Tuyền Trung Thủy", "Tuyền Trung Thủy", "Ốc Thượng Thổ", "Ốc Thượng Thổ",
  "Tích Lịch Hỏa", "Tích Lịch Hỏa", "Tùng Bách Mộc", "Tùng Bách Mộc",
  "Trường Lưu Thủy", "Trường Lưu Thủy", "Sa Trung Kim", "Sa Trung Kim",
  "Sơn Hạ Hỏa", "Sơn Hạ Hỏa", "Bình Địa Mộc", "Bình Địa Mộc",
  "Bích Thượng Thổ", "Bích Thượng Thổ", "Kim Bạch Kim", "Kim Bạch Kim",
  "Phú Đăng Hỏa", "Phú Đăng Hỏa", "Thiên Hà Thủy", "Thiên Hà Thủy",
  "Đại Trạch Thổ", "Đại Trạch Thổ", "Thoa Xuyến Kim", "Thoa Xuyến Kim",
  "Tang Đố Mộc", "Tang Đố Mộc", "Đại Khê Thủy", "Đại Khê Thủy",
  "Sa Trung Thổ", "Sa Trung Thổ", "Thiên Thượng Hỏa", "Thiên Thượng Hỏa",
  "Thạch Lựu Mộc", "Thạch Lựu Mộc", "Đại Hải Thủy", "Đại Hải Thủy",
];

function makeCanChi(canIndex: number, chiIndex: number): CanChi {
  const can = CAN[canIndex] ?? "";
  const chi = CHI[chiIndex] ?? "";
  return { can, chi, label: `${can} ${chi}`, canIndex, chiIndex };
}

/** Position (0-59) of a Can Chi pair in the 60 hoa giáp cycle. */
export function hoaGiapIndex(canChi: CanChi): number {
  for (let i = 0; i < 60; i += 1) {
    if (i % 10 === canChi.canIndex && i % 12 === canChi.chiIndex) return i;
  }
  return 0;
}

export function napAmOf(canChi: CanChi): string {
  return NAP_AM[hoaGiapIndex(canChi)] ?? "";
}

export function canChiFromHoaGiapIndex(index: number): CanChi {
  const i = ((index % 60) + 60) % 60;
  return makeCanChi(i % 10, i % 12);
}

export function yearCanChi(lunarYear: number): CanChi {
  return makeCanChi(((lunarYear + 6) % 10 + 10) % 10, ((lunarYear + 8) % 12 + 12) % 12);
}

/** Can Chi of a lunar month (month 1 is always Dần). */
export function monthCanChi(lunar: LunarDate): CanChi {
  const yearCan = yearCanChi(lunar.year).canIndex;
  const canIndex = (yearCan * 2 + 2 + (lunar.month - 1)) % 10;
  const chiIndex = (lunar.month + 1) % 12;
  return makeCanChi(canIndex, chiIndex);
}

export function dayCanChi(solar: SolarDate): CanChi {
  const jd = jdFromDate(solar.day, solar.month, solar.year);
  return makeCanChi(((jd + 9) % 10 + 10) % 10, ((jd + 1) % 12 + 12) % 12);
}

/** Can Chi of an hour, using ngũ thử độn from the day Can. */
export function hourCanChi(dayCanIndex: number, hour: number): CanChi {
  const chiIndex = Math.floor(((hour + 1) % 24) / 2);
  const tyCan = (dayCanIndex % 5) * 2;
  const canIndex = (tyCan + chiIndex) % 10;
  return makeCanChi(canIndex, chiIndex);
}

/** Giờ hoàng đạo (auspicious hour branches) by day branch index. */
const HOANG_DAO_BY_DAY_CHI: Record<number, readonly number[]> = {
  0: [0, 1, 3, 6, 8, 9], // Tý
  6: [0, 1, 3, 6, 8, 9], // Ngọ
  1: [2, 3, 5, 8, 10, 11], // Sửu
  7: [2, 3, 5, 8, 10, 11], // Mùi
  2: [0, 1, 4, 5, 7, 10], // Dần
  8: [0, 1, 4, 5, 7, 10], // Thân
  3: [0, 2, 3, 6, 7, 9], // Mão
  9: [0, 2, 3, 6, 7, 9], // Dậu
  4: [2, 4, 5, 8, 9, 11], // Thìn
  10: [2, 4, 5, 8, 9, 11], // Tuất
  5: [1, 4, 6, 7, 10, 11], // Tỵ
  11: [1, 4, 6, 7, 10, 11], // Hợi
};

const HOUR_RANGES = [
  "23:00–01:00", "01:00–03:00", "03:00–05:00", "05:00–07:00",
  "07:00–09:00", "09:00–11:00", "11:00–13:00", "13:00–15:00",
  "15:00–17:00", "17:00–19:00", "19:00–21:00", "21:00–23:00",
] as const;

/** All 12 double-hours of a day with hoàng đạo / hắc đạo marking. */
export function hoursOfDay(solar: SolarDate): HourInfo[] {
  const day = dayCanChi(solar);
  const hoangDao = HOANG_DAO_BY_DAY_CHI[day.chiIndex] ?? [];
  return CHI.map((chi, chiIndex) => {
    const hour = hourCanChi(day.canIndex, chiIndex * 2);
    return {
      chi,
      canChi: hour.label,
      range: HOUR_RANGES[chiIndex] ?? "",
      hoangDao: hoangDao.includes(chiIndex),
    };
  });
}

export const TRUC = [
  "Kiến", "Trừ", "Mãn", "Bình", "Định", "Chấp",
  "Phá", "Nguy", "Thành", "Thu", "Khai", "Bế",
] as const;

/**
 * Trực of a day (thập nhị trực). Trực follows the tiết-khí month, not
 * the lunar month: Kiến is the day whose branch equals the branch of
 * the current tiết month (Dần from Lập Xuân, Mão from Kinh Trập, …).
 */
export function trucOfDay(solar: SolarDate): string {
  const dayChi = dayCanChi(solar).chiIndex;
  const monthChi = tietMonthChiIndex(solar);
  return TRUC[(dayChi - monthChi + 12) % 12] ?? "";
}

/** Ngũ hành tương sinh: Mộc→Hỏa→Thổ→Kim→Thủy→Mộc. */
const SINH: Record<string, string> = {
  "Mộc": "Hỏa", "Hỏa": "Thổ", "Thổ": "Kim", "Kim": "Thủy", "Thủy": "Mộc",
};
/** Ngũ hành tương khắc: Mộc→Thổ→Thủy→Hỏa→Kim→Mộc. */
const KHAC: Record<string, string> = {
  "Mộc": "Thổ", "Thổ": "Thủy", "Thủy": "Hỏa", "Hỏa": "Kim", "Kim": "Mộc",
};

export function elementRelation(element: string): { sinh: string; khac: string; duocSinh: string } {
  const duocSinh =
    Object.entries(SINH).find(([, target]) => target === element)?.[0] ?? "";
  return {
    sinh: SINH[element] ?? "",
    khac: KHAC[element] ?? "",
    duocSinh,
  };
}

/** Element (ngũ hành) of a nạp âm name, e.g. "Thiên Hà Thủy" → "Thủy". */
export function napAmElement(napAm: string): string {
  const last = napAm.split(" ").at(-1) ?? "";
  return ["Kim", "Mộc", "Thủy", "Hỏa", "Thổ"].includes(last) ? last : "";
}
