import type { SolarDate, ThanNhat } from "./types";
import { solarToLunar } from "./lunar";
import { dayCanChi } from "./canchi";

/**
 * 12 thần trực nhật (Hoàng Đạo / Hắc Đạo) in cycle order, starting at
 * Thanh Long. 6 hoàng đạo: Thanh Long, Minh Đường, Kim Quỹ, Bảo Quang
 * (còn gọi Kim Đường / Thiên Đức), Ngọc Đường, Tư Mệnh; 6 hắc đạo:
 * Thiên Hình, Chu Tước, Bạch Hổ, Thiên Lao, Huyền Vũ (Nguyên Vũ),
 * Câu Trận.
 */
export const THAN_NHAT: readonly ThanNhat[] = [
  { name: "Thanh Long", hoangDao: true },
  { name: "Minh Đường", hoangDao: true },
  { name: "Thiên Hình", hoangDao: false },
  { name: "Chu Tước", hoangDao: false },
  { name: "Kim Quỹ", hoangDao: true },
  { name: "Bảo Quang", hoangDao: true },
  { name: "Bạch Hổ", hoangDao: false },
  { name: "Ngọc Đường", hoangDao: true },
  { name: "Thiên Lao", hoangDao: false },
  { name: "Huyền Vũ", hoangDao: false },
  { name: "Tư Mệnh", hoangDao: true },
  { name: "Câu Trận", hoangDao: false },
];

/**
 * Thần trực nhật of a day, which decides "ngày hoàng đạo / hắc đạo".
 *
 * Rule: Thanh Long falls on the day whose chi is
 *   tháng Dần/Thân → Tý, Mão/Dậu → Dần, Thìn/Tuất → Thìn,
 *   Tỵ/Hợi → Ngọ, Ngọ/Tý → Thân, Mùi/Sửu → Tuất,
 * then the 12 thần follow the day chi in order.
 *
 * Month = LUNAR month number (tháng 1 âm = Dần … tháng 12 = Sửu), NOT
 * the tiết-khí month used for trực. A leap month uses the number of
 * the month it repeats (nhuận 6 → Mùi). Verified 18/12/2026 against
 * xemngay.com, xemlicham.com and lichvannien365.com: 20 dates × 3
 * sites = 60/60 match, incl. 11 dates where lunar and tiết months
 * differ (5–16/2/2026, 30/1–2/2/2025, 7/12/2026, 10/8/2025) and
 * leap months nhuận 2/2023, nhuận 4/2020, nhuận 6/2025. Names follow
 * the majority (xemlicham.com writes "Kim Đường" for Bảo Quang;
 * xemngay.com writes "Nguyên Vũ" for Huyền Vũ).
 */
export function thanOfDay(solar: SolarDate): ThanNhat {
  const lunarMonthChi = (solarToLunar(solar).month + 1) % 12; // 1 → Dần (2)
  // Dần(2)/Thân(8) → 0, Mão/Dậu → 2, … Mùi(7)/Sửu(1) → 10.
  const thanhLongChi = (((lunarMonthChi - 2 + 12) % 6) * 2) % 12;
  const dayChi = dayCanChi(solar).chiIndex;
  return THAN_NHAT[(dayChi - thanhLongChi + 12) % 12]!;
}

/** "Ngày Thanh Long hoàng đạo" / "Ngày Bạch Hổ hắc đạo". */
export function thanLabel(than: ThanNhat): string {
  return `Ngày ${than.name} ${than.hoangDao ? "hoàng đạo" : "hắc đạo"}`;
}
