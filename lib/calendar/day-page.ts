import { CHI } from "./canchi";
import { PURPOSE_LABELS, isGoodDay, scoreDay } from "./detail";
import { formatSolar } from "./format";
import { addDays, diffDays, isValidSolarDate } from "./lunar";
import type { DayDetail, GoodDayPurpose, SolarDate } from "./types";

/**
 * Trang lịch âm từng ngày: /lich-am/<năm>/thang-<m>/ngay-<d>.
 * Người dùng tìm "ngày 25/12/2026 là ngày bao nhiêu âm lịch / có tốt không /
 * là thứ mấy", "lịch âm ngày 23 12 2026" (Google Suggest 23/12).
 */

/**
 * Cửa sổ index (sitemap + link nội bộ follow): 7 ngày trước → 60 ngày sau hôm nay (giờ VN).
 * 28/12: thu từ 30/180 vì GSC chỉ còn 6 trang được index, trang ngày chiếm 211/306 sitemap.
 */
export const DAY_INDEX_WINDOW = { before: 7, after: 60 } as const;

/**
 * Thẻ robots cho index sớm hơn sitemap 21 ngày: trang dựng sẵn/ISR có thể giữ thẻ cũ,
 * nên ngày vừa vào sitemap không được còn dính noindex. Cần deploy lại trong vòng 21 ngày.
 */
export const DAY_ROBOTS_MARGIN = 21;

/** Dựng sẵn lúc build — rộng hơn cửa sổ index để bot quét không làm Worker free quá tải (503). */
export const DAY_PRERENDER_WINDOW = { before: 30, after: 201 } as const;

export function dayPath(solar: SolarDate): string {
  return `/lich-am/${solar.year}/thang-${solar.month}/ngay-${solar.day}`;
}

/** "ngay-5" → 5. Không nhận số 0 đứng đầu ("ngay-05") để mỗi ngày chỉ có 1 URL. */
export function parseDayParam(raw: string): number | null {
  const match = /^ngay-([1-9]\d?)$/.exec(raw);
  if (!match) return null;
  const day = Number(match[1]);
  return day >= 1 && day <= 31 ? day : null;
}

export function isValidDay(solar: SolarDate): boolean {
  return solar.year >= 1900 && solar.year <= 2100 && isValidSolarDate(solar);
}

export function isIndexableDay(solar: SolarDate, today: SolarDate): boolean {
  const diff = diffDays(today, solar);
  return diff >= -DAY_INDEX_WINDOW.before && diff <= DAY_INDEX_WINDOW.after;
}

/** Trang ngày có được để thẻ robots index không (cửa sổ index + biên). */
export function allowsIndexRobots(solar: SolarDate, today: SolarDate): boolean {
  const diff = diffDays(today, solar);
  return diff >= -DAY_INDEX_WINDOW.before && diff <= DAY_INDEX_WINDOW.after + DAY_ROBOTS_MARGIN;
}

function daysInWindow(today: SolarDate, window: { before: number; after: number }): SolarDate[] {
  const total = window.before + window.after + 1;
  return Array.from({ length: total }, (_, i) => addDays(today, i - window.before));
}

/** Các ngày trong cửa sổ index (dùng cho sitemap). */
export const indexableDays = (today: SolarDate) => daysInWindow(today, DAY_INDEX_WINDOW);

/** Các ngày dựng sẵn lúc build. */
export const prerenderDays = (today: SolarDate) => daysInWindow(today, DAY_PRERENDER_WINDOW);

/**
 * Việc nên làm / nên tránh theo thập nhị trực (lịch vạn niên dân gian).
 * Chỉ mang tính tham khảo văn hóa.
 */
export const TRUC_ADVICE: Record<string, { meaning: string; good: string; avoid: string }> = {
  Kiến: {
    meaning: "khởi đầu, dựng lên",
    good: "xuất hành, khai trương, nhậm chức, gặp gỡ đối tác",
    avoid: "động thổ, đào giếng, an táng",
  },
  Trừ: {
    meaning: "trừ bỏ cái cũ",
    good: "dọn dẹp, chữa bệnh, cắt tóc, cúng giải hạn",
    avoid: "cưới hỏi, khai trương, đi xa",
  },
  Mãn: {
    meaning: "đầy đủ",
    good: "cầu tài, cúng tế, khai trương, mua hàng, nhập kho",
    avoid: "kiện tụng, nhậm chức, chữa bệnh",
  },
  Bình: {
    meaning: "bình thường, yên ổn",
    good: "sửa sang nhà cửa, làm đường, việc thường ngày",
    avoid: "khởi sự việc lớn, kiện tụng",
  },
  Định: {
    meaning: "ổn định",
    good: "ký kết, cưới hỏi, nhập trạch, mua bán",
    avoid: "kiện tụng, đi xa, chữa bệnh",
  },
  Chấp: {
    meaning: "giữ gìn",
    good: "sửa chữa, xây dựng nhỏ, trồng cây, tuyển người",
    avoid: "xuất hành, dời nhà, xuất tiền lớn",
  },
  Phá: {
    meaning: "phá bỏ",
    good: "phá dỡ nhà cũ, chữa bệnh, dọn dẹp",
    avoid: "cưới hỏi, khai trương, ký kết, động thổ",
  },
  Nguy: {
    meaning: "nguy hiểm",
    good: "cúng lễ, việc nhỏ trong nhà",
    avoid: "leo cao, đi sông nước, việc mạo hiểm, việc lớn",
  },
  Thành: {
    meaning: "thành tựu",
    good: "cưới hỏi, khai trương, nhập trạch, ký kết, nhập học",
    avoid: "kiện tụng, tranh chấp",
  },
  Thu: {
    meaning: "thu về",
    good: "thu nợ, thu hoạch, nhập kho, mua sắm",
    avoid: "khai trương, xuất hành, an táng",
  },
  Khai: {
    meaning: "mở mang",
    good: "khai trương, xuất hành, cưới hỏi, động thổ, nhập học",
    avoid: "an táng, động mộ",
  },
  Bế: {
    meaning: "đóng lại",
    good: "đắp đê, lấp hố, xây tường, việc kết thúc",
    avoid: "khai trương, xuất hành, cưới hỏi, chữa mắt",
  },
};

/** Tuổi xung với ngày (lục xung theo chi ngày). */
export function clashChiOfDay(detail: DayDetail): string {
  return CHI[(detail.dayCanChi.chiIndex + 6) % 12] ?? "";
}

const PURPOSES: GoodDayPurpose[] = ["cuoi-hoi", "khai-truong", "dong-tho", "xuat-hanh", "ky-ket"];

export interface PurposeVerdict {
  purpose: GoodDayPurpose;
  label: string;
  score: number;
  good: boolean;
}

/** Từng việc: ngày tốt (hoàng đạo + trực ≥ 70) hay không, cùng luật với /ngay-tot. */
export function purposeVerdicts(detail: DayDetail): PurposeVerdict[] {
  return PURPOSES.map((purpose) => {
    const scored = scoreDay(detail, purpose);
    return { purpose, label: PURPOSE_LABELS[purpose], score: scored.score, good: isGoodDay(scored) };
  });
}

/** Kết luận ngắn: tốt / bình thường / xấu (việc chung). */
export function dayVerdict(detail: DayDetail): { label: "tốt" | "bình thường" | "xấu"; reason: string } {
  const scored = scoreDay(detail, "viec-chung");
  if (!detail.than.hoangDao) {
    return { label: "xấu", reason: `ngày hắc đạo (${detail.than.name})` };
  }
  if (isGoodDay(scored)) {
    return { label: "tốt", reason: `ngày hoàng đạo (${detail.than.name}), trực ${detail.truc}` };
  }
  return { label: "bình thường", reason: `ngày hoàng đạo (${detail.than.name}) nhưng trực ${detail.truc} chưa đẹp` };
}

const lunarDayName = (day: number) => (day === 1 ? "mùng 1" : day === 15 ? "Rằm (15)" : day <= 10 ? `mùng ${day}` : `ngày ${day}`);

export const lunarMonthName = (month: number, leap: boolean) =>
  `tháng ${month === 1 ? "Giêng" : month === 12 ? "Chạp" : month}${leap ? " nhuận" : ""}`;

/** "mùng 6 tháng Chạp năm Bính Ngọ" */
export function lunarPhrase(detail: DayDetail): string {
  return `${lunarDayName(detail.lunar.day)} ${lunarMonthName(detail.lunar.month, detail.lunar.leap)} năm ${detail.yearCanChi.label}`;
}

/** Câu trả lời chính, cũng dùng làm subtitle + meta. */
export function dayAnswer(detail: DayDetail): string {
  const v = dayVerdict(detail);
  return (
    `${detail.weekdayLabel}, ${formatSolar(detail.solar)} dương lịch là ${lunarPhrase(detail)} ` +
    `(${detail.lunar.day}/${detail.lunar.month}${detail.lunar.leap ? " nhuận" : ""} âm lịch), ngày ${detail.dayCanChi.label}. ` +
    `Ngày ${v.label}: ${v.reason}.`
  );
}

export function dayFaqs(detail: DayDetail): Array<{ question: string; answer: string }> {
  const s = formatSolar(detail.solar);
  const v = dayVerdict(detail);
  const advice = TRUC_ADVICE[detail.truc];
  const goodFor = purposeVerdicts(detail).filter((p) => p.good).map((p) => p.label.toLowerCase());
  return [
    {
      question: `Ngày ${s} là ngày bao nhiêu âm lịch?`,
      answer: `Ngày ${s} dương lịch là ${lunarPhrase(detail)}, tức ${detail.lunar.day}/${detail.lunar.month}${detail.lunar.leap ? " nhuận" : ""}/${detail.lunar.year} âm lịch.`,
    },
    {
      question: `Ngày ${s} là thứ mấy?`,
      answer: `Ngày ${s} là ${detail.weekdayLabel.toLowerCase()}.`,
    },
    {
      question: `Ngày ${s} có tốt không?`,
      answer:
        `Theo lịch vạn niên, đây là ngày ${v.label}: ${v.reason}. ` +
        (goodFor.length ? `Ngày hợp: ${goodFor.join(", ")}. ` : "Ngày này không đạt chuẩn ngày tốt cho cưới hỏi, khai trương, động thổ, xuất hành hay ký kết. ") +
        (advice ? `Trực ${detail.truc} nên ${advice.good}; nên tránh ${advice.avoid}. ` : "") +
        `Người tuổi ${clashChiOfDay(detail)} xung với ngày này. Thông tin chỉ mang tính tham khảo.`,
    },
    {
      question: `Giờ hoàng đạo ngày ${s} là giờ nào?`,
      answer: `Giờ hoàng đạo: ${detail.hoangDaoHours.map((h) => `${h.chi} (${h.range})`).join(", ")}.`,
    },
  ];
}

/** Title ≤ 60 ký tự (test kiểm mọi ngày trong cửa sổ). */
export function dayTitle(detail: DayDetail): string {
  const lunar = `${detail.lunar.day}/${detail.lunar.month}${detail.lunar.leap ? " nhuận" : ""}`;
  return `Ngày ${formatSolar(detail.solar)} Âm Lịch Là ${lunar} — Tốt Hay Xấu?`;
}

/** Description ≤ 135 ký tự. */
export function dayDescription(detail: DayDetail): string {
  return (
    `${detail.weekdayLabel} ${formatSolar(detail.solar)} là ${lunarPhrase(detail)}, ngày ${detail.dayCanChi.label}, ` +
    `ngày ${dayVerdict(detail).label}. Giờ hoàng đạo, việc nên làm, tuổi xung.`
  );
}
