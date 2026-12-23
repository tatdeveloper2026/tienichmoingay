import { scoreDay } from "./detail";
import type { DayDetail } from "./types";

/** Trực-based "việc chung" rating (separate from hoàng đạo / hắc đạo). */
export function dayQuality(detail: DayDetail): { label: string; className: string } {
  const { score } = scoreDay(detail, "viec-chung");
  const truc = `Trực ${detail.truc}`;
  if (score >= 80)
    return {
      label: `${truc}: tốt · ${score}/100 (tham khảo)`,
      className: "border-emerald-700/40 bg-emerald-50 text-emerald-900",
    };
  if (score >= 60)
    return {
      label: `${truc}: khá · ${score}/100 (tham khảo)`,
      className: "border-gold/60 bg-gold/15 text-[#6f551f]",
    };
  if (score >= 45)
    return {
      label: `${truc}: trung bình · ${score}/100 (tham khảo)`,
      className: "border-line bg-ivory text-ink",
    };
  return {
    label: `${truc}: nên tránh việc lớn · ${score}/100 (tham khảo)`,
    className: "border-primary/40 bg-primary/5 text-primary",
  };
}
