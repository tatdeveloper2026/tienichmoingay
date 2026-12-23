import { CHI, yearCanChi } from "./canchi";

/**
 * Lục xung: two địa chi 6 positions apart (Tý–Ngọ, Sửu–Mùi, Dần–Thân,
 * Mão–Dậu, Thìn–Tuất, Tỵ–Hợi). Folk practice avoids days whose chi
 * clashes with the person's birth-year chi for big events. Reference only.
 */
export function chiClashes(a: number, b: number): boolean {
  return (((a - b) % 12) + 12) % 12 === 6;
}

/** Birth year (lunar) → { label "Canh Ngọ", clashChi "Tý" } or null if out of range. */
export function birthYearInfo(birthYear: number): { label: string; chiIndex: number; clashChi: string } | null {
  if (!Number.isInteger(birthYear) || birthYear < 1900 || birthYear > 2100) return null;
  const cc = yearCanChi(birthYear);
  return { label: cc.label, chiIndex: cc.chiIndex, clashChi: CHI[(cc.chiIndex + 6) % 12] ?? "" };
}
