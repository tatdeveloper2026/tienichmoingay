import { describe, expect, it } from "vitest";
import { birthYearInfo, chiClashes } from "@/lib/calendar/tuoi-xung";
import { dayDetail } from "@/lib/calendar/detail";

describe("tuổi xung (lục xung)", () => {
  it("cặp lục xung", () => {
    expect(chiClashes(0, 6)).toBe(true); // Tý–Ngọ
    expect(chiClashes(7, 1)).toBe(true); // Mùi–Sửu
    expect(chiClashes(0, 0)).toBe(false);
    expect(chiClashes(0, 3)).toBe(false);
  });
  it("năm sinh → can chi + chi xung", () => {
    expect(birthYearInfo(1990)).toMatchObject({ label: "Canh Ngọ", clashChi: "Tý" });
    expect(birthYearInfo(1995)).toMatchObject({ label: "Ất Hợi", clashChi: "Tỵ" });
    expect(birthYearInfo(2000)).toMatchObject({ label: "Canh Thìn", clashChi: "Tuất" });
    expect(birthYearInfo(1899)).toBeNull();
  });
  it("ngày chi Tý xung tuổi Ngọ (1990)", () => {
    // tìm 1 ngày chi Tý gần 01/01/2027
    for (let d = 1; d <= 12; d++) {
      const detail = dayDetail({ day: d, month: 1, year: 2027 });
      const clash = chiClashes(detail.dayCanChi.chiIndex, birthYearInfo(1990)!.chiIndex);
      expect(clash).toBe(detail.dayCanChi.chi === "Tý");
    }
  });
});
