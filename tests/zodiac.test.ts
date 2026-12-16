import { describe, expect, it } from "vitest";
import { CHI, yearCanChi } from "@/lib/calendar/canchi";
import { ZODIAC_ANIMALS, zodiacOf } from "@/lib/calendar/zodiac";

describe("12 con giáp", () => {
  it("maps every địa chi Tý→Hợi to the Vietnamese zodiac animal", () => {
    expect(CHI.map((chi) => zodiacOf(chi).animal)).toEqual([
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
    ]);
    expect(ZODIAC_ANIMALS).toHaveLength(12);
  });

  it("maps by index and wraps around the 12-year cycle", () => {
    expect(zodiacOf(0).label).toBe("Tý · Chuột");
    expect(zodiacOf(6).label).toBe("Ngọ · Ngựa");
    expect(zodiacOf(12).chi).toBe("Tý");
    expect(zodiacOf(-1).chi).toBe("Hợi");
  });

  it("agrees with Can Chi years (2026 Bính Ngọ, 2024 Giáp Thìn, 1990 Canh Ngọ)", () => {
    expect(zodiacOf(yearCanChi(2026).chiIndex).animal).toBe("Ngựa");
    expect(zodiacOf(yearCanChi(2024).chiIndex).animal).toBe("Rồng");
    expect(zodiacOf(yearCanChi(1990).chiIndex).animal).toBe("Ngựa");
    expect(zodiacOf(yearCanChi(2027).chiIndex).animal).toBe("Dê");
  });
});
