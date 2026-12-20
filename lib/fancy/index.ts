import { getStyle, orderStyles, type FancyStyle } from "./transforms";
import { stripVietnamese } from "./vietnamese";
import type { ViMode } from "@/lib/ki-tu/types";

export * from "./transforms";
export * from "./vietnamese";

/** Khung trang trí. Index 0 = không khung. */
export const FRAMES: readonly (readonly [string, string])[] = [
  ["", ""],
  ["亗", "亗"],
  ["꧁", "꧂"],
  ["★彡", "彡★"],
  ["♛", "♛"],
  ["メ", "メ"],
  ["☠", "☠"],
  ["『", "』"],
  ["ঔৣ", "ঔৣ"],
  ["✿", "✿"],
  ["⚡", "⚡"],
  ["ミ★", "★彡"],
  ["ʚ", "ɞ"],
];

const NO_FRAME = ["", ""] as const;

export interface RenderOptions {
  viMode: ViMode;
  frame: number;
}

/** Tên → chuỗi hoàn chỉnh theo 1 kiểu (bỏ dấu nếu cần, bọc khung). */
export function renderName(name: string, style: FancyStyle, opts: RenderOptions): string {
  const base = opts.viMode === "strip" ? stripVietnamese(name) : name;
  const [l, r] = FRAMES[opts.frame] ?? NO_FRAME;
  return `${l}${style.fn(base)}${r}`;
}

/** Toàn bộ kết quả cho 1 tên, kiểu featured lên đầu. */
export function renderAll(name: string, featured: string[], opts: RenderOptions) {
  return orderStyles(featured).map((style) => ({
    styleId: style.id,
    styleName: style.name,
    text: renderName(name, style, opts),
  }));
}

/** Tổ hợp ngẫu nhiên (kiểu + khung). rand inject được để test. */
export function renderRandom(
  name: string,
  count: number,
  viMode: ViMode,
  rand: () => number = Math.random,
) {
  const styles = orderStyles([]).slice(0, 12); // bỏ 3 kiểu dùng dấu kết hợp/lộn ngược cho dễ đọc
  return Array.from({ length: count }, () => {
    const style = styles[Math.floor(rand() * styles.length)] ?? styles[0]!;
    const frame = 1 + Math.floor(rand() * (FRAMES.length - 1));
    return { styleId: style.id, styleName: style.name, text: renderName(name, style, { viMode, frame }) };
  });
}

export { getStyle };
