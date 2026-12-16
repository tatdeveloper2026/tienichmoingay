import type { LunarDate, SolarDate } from "./types";

/**
 * Local holiday dataset, kept separate from the UI and served through
 * lib/services/holiday-service.ts so it can be replaced by an API later.
 *
 * These are fixed calendar holidays (solar day-month or lunar
 * day-month). This dataset does NOT claim official days off or
 * make-up holidays (nghỉ bù) — those are announced yearly by the
 * government and must be checked against the official notice.
 */
export type HolidayCalendar = "solar" | "lunar";
export type HolidayKind = "quoc-gia" | "truyen-thong" | "quoc-te";

export interface HolidayDef {
  name: string;
  calendar: HolidayCalendar;
  day: number;
  month: number;
  kind: HolidayKind;
  description: string;
  /** Short label for dense calendar cells; falls back to `name`. */
  shortName?: string;
  /** Statutory public holiday in Vietnam (fixed date only). */
  statutory?: boolean;
}

export const HOLIDAY_KIND_LABELS: Record<HolidayKind, string> = {
  "quoc-gia": "Ngày lễ quốc gia",
  "truyen-thong": "Lễ truyền thống",
  "quoc-te": "Ngày quốc tế / kỷ niệm",
};

export const HOLIDAYS: readonly HolidayDef[] = [
  { name: "Tết Dương lịch", shortName: "Tết Dương lịch", calendar: "solar", day: 1, month: 1, kind: "quoc-gia", statutory: true, description: "Ngày đầu tiên của năm dương lịch." },
  { name: "Lễ Tình nhân", calendar: "solar", day: 14, month: 2, kind: "quoc-te", description: "Ngày lễ tình yêu Valentine." },
  { name: "Ngày Quốc tế Phụ nữ", shortName: "Quốc tế Phụ nữ", calendar: "solar", day: 8, month: 3, kind: "quoc-te", description: "Tôn vinh phụ nữ trên toàn thế giới." },
  { name: "Ngày Giải phóng miền Nam", shortName: "Giải phóng miền Nam", calendar: "solar", day: 30, month: 4, kind: "quoc-gia", statutory: true, description: "Kỷ niệm ngày thống nhất đất nước 30/04/1975." },
  { name: "Ngày Quốc tế Lao động", shortName: "Quốc tế Lao động", calendar: "solar", day: 1, month: 5, kind: "quoc-gia", statutory: true, description: "Ngày hội của người lao động quốc tế." },
  { name: "Ngày Quốc tế Thiếu nhi", shortName: "Quốc tế Thiếu nhi", calendar: "solar", day: 1, month: 6, kind: "quoc-te", description: "Ngày dành cho trẻ em." },
  { name: "Ngày Thương binh Liệt sĩ", shortName: "Thương binh Liệt sĩ", calendar: "solar", day: 27, month: 7, kind: "quoc-gia", description: "Tri ân thương binh, liệt sĩ và người có công." },
  { name: "Quốc khánh", calendar: "solar", day: 2, month: 9, kind: "quoc-gia", statutory: true, description: "Kỷ niệm Tuyên ngôn Độc lập 02/09/1945." },
  { name: "Ngày Phụ nữ Việt Nam", shortName: "Phụ nữ Việt Nam", calendar: "solar", day: 20, month: 10, kind: "quoc-te", description: "Ngày truyền thống của phụ nữ Việt Nam." },
  { name: "Ngày Nhà giáo Việt Nam", shortName: "Nhà giáo Việt Nam", calendar: "solar", day: 20, month: 11, kind: "quoc-te", description: "Tri ân thầy cô giáo." },
  { name: "Lễ Giáng sinh", shortName: "Giáng sinh", calendar: "solar", day: 25, month: 12, kind: "quoc-te", description: "Lễ Noel, ngày Chúa Giáng sinh." },
  { name: "Ngày thành lập Đảng Cộng sản Việt Nam", shortName: "Thành lập Đảng", calendar: "solar", day: 3, month: 2, kind: "quoc-gia", description: "Kỷ niệm ngày thành lập Đảng Cộng sản Việt Nam 03/02/1930." },
  { name: "Ngày Thầy thuốc Việt Nam", shortName: "Thầy thuốc Việt Nam", calendar: "solar", day: 27, month: 2, kind: "quoc-te", description: "Tôn vinh đội ngũ thầy thuốc Việt Nam." },
  { name: "Ngày thành lập Đoàn TNCS Hồ Chí Minh", shortName: "Thành lập Đoàn", calendar: "solar", day: 26, month: 3, kind: "quoc-gia", description: "Kỷ niệm ngày thành lập Đoàn Thanh niên Cộng sản Hồ Chí Minh 26/03/1931." },
  { name: "Ngày Báo chí Cách mạng Việt Nam", shortName: "Báo chí Việt Nam", calendar: "solar", day: 21, month: 6, kind: "quoc-te", description: "Ngày truyền thống của báo chí cách mạng Việt Nam." },
  { name: "Ngày Gia đình Việt Nam", shortName: "Gia đình Việt Nam", calendar: "solar", day: 28, month: 6, kind: "quoc-te", description: "Tôn vinh mái ấm gia đình Việt Nam." },
  { name: "Ngày Cách mạng tháng Tám thành công", shortName: "Cách mạng tháng Tám", calendar: "solar", day: 19, month: 8, kind: "quoc-gia", description: "Kỷ niệm Cách mạng tháng Tám thành công 19/08/1945." },
  { name: "Ngày Giải phóng Thủ đô", shortName: "Giải phóng Thủ đô", calendar: "solar", day: 10, month: 10, kind: "quoc-gia", description: "Kỷ niệm ngày Giải phóng Thủ đô Hà Nội 10/10/1954." },
  { name: "Ngày Doanh nhân Việt Nam", shortName: "Doanh nhân Việt Nam", calendar: "solar", day: 13, month: 10, kind: "quoc-te", description: "Tôn vinh đội ngũ doanh nhân Việt Nam." },
  { name: "Ngày Pháp luật Việt Nam", shortName: "Pháp luật Việt Nam", calendar: "solar", day: 9, month: 11, kind: "quoc-gia", description: "Ngày tôn vinh Hiến pháp và pháp luật Việt Nam." },
  { name: "Ngày thế giới phòng chống AIDS", shortName: "Phòng chống AIDS", calendar: "solar", day: 1, month: 12, kind: "quoc-te", description: "Ngày thế giới phòng, chống HIV/AIDS." },
  { name: "Ngày toàn quốc kháng chiến", shortName: "Kháng chiến", calendar: "solar", day: 19, month: 12, kind: "quoc-gia", description: "Kỷ niệm ngày Toàn quốc kháng chiến 19/12/1946." },
  { name: "Ngày thành lập Quân đội nhân dân Việt Nam", shortName: "QĐND VN", calendar: "solar", day: 22, month: 12, kind: "quoc-gia", description: "Kỷ niệm ngày thành lập Quân đội nhân dân Việt Nam 22/12/1944." },
  { name: "Tết Nguyên Đán", calendar: "lunar", day: 1, month: 1, kind: "quoc-gia", statutory: true, description: "Mùng 1 Tết — ngày lễ lớn nhất của người Việt." },
  { name: "Mùng 2 Tết", calendar: "lunar", day: 2, month: 1, kind: "truyen-thong", description: "Ngày thứ hai của Tết Nguyên Đán." },
  { name: "Mùng 3 Tết", calendar: "lunar", day: 3, month: 1, kind: "truyen-thong", description: "Ngày thứ ba của Tết Nguyên Đán, thường là ngày hóa vàng." },
  { name: "Rằm tháng Giêng", calendar: "lunar", day: 15, month: 1, kind: "truyen-thong", description: "Tết Nguyên Tiêu, rằm đầu tiên của năm âm lịch." },
  { name: "Tết Hàn Thực", calendar: "lunar", day: 3, month: 3, kind: "truyen-thong", description: "Ngày làm bánh trôi, bánh chay tưởng nhớ tổ tiên." },
  { name: "Giỗ Tổ Hùng Vương", shortName: "Giỗ Tổ Hùng Vương", calendar: "lunar", day: 10, month: 3, kind: "quoc-gia", statutory: true, description: "Giỗ các Vua Hùng, ngày lễ quốc gia." },
  { name: "Lễ Phật Đản", calendar: "lunar", day: 15, month: 4, kind: "truyen-thong", description: "Ngày Đức Phật đản sinh (rằm tháng 4)." },
  { name: "Tết Đoan Ngọ", calendar: "lunar", day: 5, month: 5, kind: "truyen-thong", description: "Tết diệt sâu bọ, mùng 5 tháng 5 âm lịch." },
  { name: "Thất Tịch", calendar: "lunar", day: 7, month: 7, kind: "truyen-thong", description: "Ngày Ngưu Lang — Chức Nữ gặp nhau." },
  { name: "Lễ Vu Lan", calendar: "lunar", day: 15, month: 7, kind: "truyen-thong", description: "Rằm tháng 7, mùa báo hiếu cha mẹ." },
  { name: "Tết Trung Thu", calendar: "lunar", day: 15, month: 8, kind: "truyen-thong", description: "Rằm tháng 8, Tết của thiếu nhi, phá cỗ trông trăng." },
  { name: "Tết Trùng Cửu", calendar: "lunar", day: 9, month: 9, kind: "truyen-thong", description: "Ngày mùng 9 tháng 9 âm lịch." },
  { name: "Tết Trùng Thập", calendar: "lunar", day: 10, month: 10, kind: "truyen-thong", description: "Ngày mùng 10 tháng 10 âm lịch." },
  { name: "Ông Táo về trời", shortName: "Ông Táo về trời", calendar: "lunar", day: 23, month: 12, kind: "truyen-thong", description: "Tiễn Táo quân về trời báo cáo cuối năm." },
];

export function holidaysOf(solar: SolarDate, lunar: LunarDate): string[] {
  const result: string[] = [];
  for (const holiday of HOLIDAYS) {
    if (holiday.calendar === "solar" && holiday.day === solar.day && holiday.month === solar.month) {
      result.push(holiday.name);
    }
    if (holiday.calendar === "lunar" && !lunar.leap && holiday.day === lunar.day && holiday.month === lunar.month) {
      result.push(holiday.name);
    }
  }
  if (!lunar.leap) {
    if (lunar.day === 15 && lunar.month !== 1 && lunar.month !== 7 && lunar.month !== 8) {
      result.push("Ngày rằm");
    }
    if (lunar.day === 1 && lunar.month !== 1) {
      result.push("Mùng 1");
    }
  }
  return result;
}

export function isHoliday(solar: SolarDate, lunar: LunarDate): boolean {
  return holidaysOf(solar, lunar).length > 0;
}

/** Holiday definitions (without generic mùng 1 / rằm) for one date. */
export function holidayDefsOf(solar: SolarDate, lunar: LunarDate): HolidayDef[] {
  return HOLIDAYS.filter((holiday) =>
    holiday.calendar === "solar"
      ? holiday.day === solar.day && holiday.month === solar.month
      : !lunar.leap && holiday.day === lunar.day && holiday.month === lunar.month,
  );
}

/**
 * Short red label shown inside a dense month-calendar cell.
 * A named holiday wins over the generic mùng 1 / ngày rằm label
 * (e.g. Tết Trung Thu instead of "Ngày rằm"); the generic label is
 * still announced in the cell aria-label by the UI.
 */
export function calendarEventLabel(solar: SolarDate, lunar: LunarDate): string | null {
  const defs = holidayDefsOf(solar, lunar);
  const first = defs[0];
  if (first) return first.shortName ?? first.name;
  if (!lunar.leap && lunar.day === 1) return "Ngày mùng 1";
  if (!lunar.leap && lunar.day === 15) return "Ngày rằm";
  return null;
}

/** Full event label for wider calendar cells (sm and up). */
export function calendarEventFullLabel(solar: SolarDate, lunar: LunarDate): string | null {
  const first = holidayDefsOf(solar, lunar)[0];
  if (first) return first.name;
  return calendarEventLabel(solar, lunar);
}
