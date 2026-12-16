import { CHI } from "./canchi";

/** 12 con giáp Việt Nam theo thứ tự địa chi Tý → Hợi. */
export const ZODIAC_ANIMALS = [
  "Chuột",
  "Trâu",
  "Hổ",
  "Mèo",
  "Rồng",
  "Rắn",
  "Ngựa",
  "Dê",
  "Khỉ",
  "Gà",
  "Chó",
  "Lợn",
] as const;

export interface ZodiacInfo {
  chiIndex: number;
  chi: string;
  animal: string;
  /** Nhãn hiển thị, ví dụ "Ngọ · Ngựa". */
  label: string;
}

/** Map địa chi (theo tên hoặc chỉ số 0–11) sang con giáp tương ứng. */
export function zodiacOf(chi: string | number): ZodiacInfo {
  const chiIndex =
    typeof chi === "number"
      ? ((chi % 12) + 12) % 12
      : Math.max(0, (CHI as readonly string[]).indexOf(chi));
  const chiName = CHI[chiIndex] ?? "Tý";
  const animal = ZODIAC_ANIMALS[chiIndex] ?? "Chuột";
  return { chiIndex, chi: chiName, animal, label: `${chiName} · ${animal}` };
}
