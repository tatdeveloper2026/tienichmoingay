import type { DayDetail, GoodDayPurpose, LunarDate, SolarDate } from "./types";
import { PURPOSE_LABELS, dayDetail, isGoodDay, scoreDay } from "./detail";
import { addDays, lunarMonthLength, lunarToSolar } from "./lunar";
import { SOLAR_MONTH_DAYS } from "./month-view";

/**
 * Cụm trang "ngày tốt theo dịp" (/ngay-tot/<slug>): tháng Chạp, xuất hành
 * Tết, cưới hỏi / khai trương / động thổ cả năm. Dữ liệu tính từ cùng luật
 * với /ngay-tot (hoàng đạo theo 12 thần + điểm trực ≥ 70), thêm 2 lệ dân
 * gian phổ biến được ĐÁNH DẤU (không ẩn): Tam Nương, Nguyệt Kỵ.
 */

/** Tam Nương: 3, 7, 13, 18, 22, 27 âm lịch. */
export const TAM_NUONG_DAYS = [3, 7, 13, 18, 22, 27] as const;
/** Nguyệt Kỵ: 5, 14, 23 âm lịch. */
export const NGUYET_KY_DAYS = [5, 14, 23] as const;

export function folkFlags(lunar: LunarDate): string[] {
  const flags: string[] = [];
  if ((TAM_NUONG_DAYS as readonly number[]).includes(lunar.day)) flags.push("Tam Nương");
  if ((NGUYET_KY_DAYS as readonly number[]).includes(lunar.day)) flags.push("Nguyệt Kỵ");
  return flags;
}

/** Hướng Hỷ Thần theo can ngày (bảng phổ biến trong lịch vạn niên). */
const HY_THAN: Record<string, string> = {
  Giáp: "Đông Bắc", Kỷ: "Đông Bắc",
  Ất: "Tây Bắc", Canh: "Tây Bắc",
  Bính: "Tây Nam", Tân: "Tây Nam",
  Đinh: "Chính Nam", Nhâm: "Chính Nam",
  Mậu: "Đông Nam", Quý: "Đông Nam",
};
/** Hướng Tài Thần theo can ngày (bảng phổ biến trong lịch vạn niên). */
const TAI_THAN: Record<string, string> = {
  Giáp: "Đông Nam", Ất: "Đông Nam",
  Bính: "Chính Đông", Đinh: "Chính Đông",
  Mậu: "Chính Bắc", Kỷ: "Chính Nam",
  Canh: "Tây Nam", Tân: "Tây Nam",
  Nhâm: "Chính Tây", Quý: "Tây Bắc",
};

export function directionsOf(detail: DayDetail): { hyThan: string; taiThan: string } {
  return { hyThan: HY_THAN[detail.dayCanChi.can] ?? "", taiThan: TAI_THAN[detail.dayCanChi.can] ?? "" };
}

const TABLE_PURPOSES: GoodDayPurpose[] = ["cuoi-hoi", "khai-truong", "dong-tho", "xuat-hanh", "ky-ket"];

export type DayVerdict = "tot" | "binh-thuong" | "xau";

export interface DayRow {
  detail: DayDetail;
  verdict: DayVerdict;
  /** Điểm việc chung (trực). */
  score: number;
  /** Mục đích mà ngày này đạt chuẩn ngày tốt. */
  goodFor: string[];
  flags: string[];
  hyThan: string;
  taiThan: string;
}

export function dayRow(detail: DayDetail): DayRow {
  const general = scoreDay(detail, "viec-chung");
  const verdict: DayVerdict = !detail.than.hoangDao ? "xau" : isGoodDay(general) ? "tot" : "binh-thuong";
  return {
    detail,
    verdict,
    score: general.score,
    goodFor: TABLE_PURPOSES.filter((p) => isGoodDay(scoreDay(detail, p))).map((p) => PURPOSE_LABELS[p]),
    flags: folkFlags(detail.lunar),
    ...directionsOf(detail),
  };
}

/** Các ngày dương từ ngày âm `from` tới `to` (gồm cả 2 đầu). */
export function lunarRangeDays(from: LunarDate, to: LunarDate): DayDetail[] {
  const start = lunarToSolar(from);
  const end = lunarToSolar(to);
  if (!start || !end) throw new Error("Ngày âm không tồn tại");
  const days: DayDetail[] = [];
  let cursor: SolarDate = start;
  for (let guard = 0; guard < 400; guard += 1) {
    days.push(dayDetail(cursor));
    if (cursor.day === end.day && cursor.month === end.month && cursor.year === end.year) return days;
    cursor = addDays(cursor, 1);
  }
  throw new Error("Khoảng ngày quá dài");
}

export interface PurposeMonth {
  month: number;
  year: number;
  /** Ngày đạt chuẩn ngày tốt cho mục đích. */
  days: { detail: DayDetail; score: number; flags: string[] }[];
  /** Ngày tốt không vướng Tam Nương / Nguyệt Kỵ (và với cưới hỏi: không rơi tháng 7 âm). */
  best: { detail: DayDetail; score: number; flags: string[] }[];
}

export function purposeYear(purpose: GoodDayPurpose, year: number): PurposeMonth[] {
  return Array.from({ length: 12 }, (_, i) => {
    const month = i + 1;
    const days = Array.from({ length: SOLAR_MONTH_DAYS(month, year) }, (_, d) =>
      scoreDay(dayDetail({ day: d + 1, month, year }), purpose),
    )
      .filter((s) => isGoodDay(s))
      .map(({ detail, score }) => {
        const flags = folkFlags(detail.lunar);
        if (purpose === "cuoi-hoi" && detail.lunar.month === 7 && !detail.lunar.leap) flags.push("tháng 7 âm");
        return { detail, score, flags };
      });
    return { month, year, days, best: days.filter((d) => d.flags.length === 0) };
  });
}

export type NgayTotPageConfig =
  | {
      slug: string;
      kind: "lunar-range";
      from: LunarDate;
      /** Ngày âm cuối; day = 0 → ngày cuối tháng (29 hoặc 30). */
      to: LunarDate;
      title: string;
      h1: string;
      eyebrow: string;
      description: string;
      lastModified: string;
    }
  | {
      slug: string;
      kind: "purpose-year";
      purpose: GoodDayPurpose;
      year: number;
      title: string;
      h1: string;
      eyebrow: string;
      description: string;
      lastModified: string;
    };

export const NGAY_TOT_PAGES: NgayTotPageConfig[] = [
  {
    slug: "thang-chap-2026",
    kind: "lunar-range",
    from: { day: 1, month: 12, year: 2026, leap: false },
    to: { day: 0, month: 12, year: 2026, leap: false },
    title: "Ngày Tốt Tháng Chạp 2026 (Bính Ngọ) — Xem Từng Ngày",
    h1: "Ngày Tốt Tháng Chạp Năm 2026",
    eyebrow: "Tháng Chạp Bính Ngọ",
    description:
      "Ngày tốt tháng Chạp năm Bính Ngọ 2026: từng ngày từ mùng 1 đến 30 tháng Chạp, hoàng đạo hay hắc đạo, trực, giờ tốt, việc nên làm.",
    lastModified: "2026-12-21",
  },
  {
    slug: "xuat-hanh-tet-2027",
    kind: "lunar-range",
    from: { day: 1, month: 1, year: 2027, leap: false },
    to: { day: 10, month: 1, year: 2027, leap: false },
    title: "Lịch Xuất Hành Tết 2027 — Ngày, Giờ, Hướng Mùng 1–10",
    h1: "Lịch Xuất Hành Tết Đinh Mùi 2027",
    eyebrow: "Tết Nguyên Đán 2027",
    description:
      "Lịch xuất hành Tết Đinh Mùi 2027 từ mùng 1 đến mùng 10: ngày hoàng đạo, giờ tốt, hướng Hỷ Thần, Tài Thần để xuất hành, mở hàng đầu năm.",
    lastModified: "2026-12-21",
  },
  {
    slug: "cuoi-hoi-2027",
    kind: "purpose-year",
    purpose: "cuoi-hoi",
    year: 2027,
    title: "Ngày Cưới Đẹp 2027 — Ngày Tốt Cưới Hỏi Từng Tháng",
    h1: "Ngày Cưới Đẹp Năm 2027",
    eyebrow: "Cưới hỏi năm 2027",
    description:
      "Ngày cưới đẹp năm 2027 từng tháng: ngày hoàng đạo có trực tốt cho cưới hỏi, đánh dấu Tam Nương, Nguyệt Kỵ, tháng 7 âm, ngày cuối tuần.",
    lastModified: "2026-12-21",
  },
  {
    slug: "khai-truong-2027",
    kind: "purpose-year",
    purpose: "khai-truong",
    year: 2027,
    title: "Ngày Khai Trương 2027 — Ngày Tốt Mở Hàng Đầu Năm",
    h1: "Ngày Tốt Khai Trương Năm 2027",
    eyebrow: "Khai trương năm 2027",
    description:
      "Ngày tốt khai trương năm 2027: ngày mở hàng đầu năm sau Tết Đinh Mùi và từng tháng trong năm, kèm giờ hoàng đạo, đánh dấu ngày kiêng.",
    lastModified: "2026-12-21",
  },
  {
    slug: "dong-tho-2027",
    kind: "purpose-year",
    purpose: "dong-tho",
    year: 2027,
    title: "Ngày Động Thổ 2027 — Ngày Tốt Làm Nhà Từng Tháng",
    h1: "Ngày Tốt Động Thổ Năm 2027",
    eyebrow: "Động thổ năm 2027",
    description:
      "Ngày tốt động thổ, làm nhà năm 2027 theo từng tháng: ngày hoàng đạo có trực hợp động thổ, giờ hoàng đạo, đánh dấu Tam Nương, Nguyệt Kỵ.",
    lastModified: "2026-12-21",
  },
];

export const NGAY_TOT_BASE = "/ngay-tot";
export const ngayTotPagePath = (slug: string) => `${NGAY_TOT_BASE}/${slug}`;

export function getNgayTotPage(slug: string): NgayTotPageConfig | undefined {
  return NGAY_TOT_PAGES.find((p) => p.slug === slug);
}

/** Ngày âm cuối thực tế (giải day = 0 thành 29/30). */
export function resolveLunarEnd(to: LunarDate): LunarDate {
  if (to.day !== 0) return to;
  const length = lunarMonthLength(to.month, to.year, to.leap);
  if (!length) throw new Error("Tháng âm không tồn tại");
  return { ...to, day: length };
}
