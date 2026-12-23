import { describe, expect, it } from "vitest";
import { sundaysBetween, tetView } from "@/lib/calendar/today-views";

describe("Đếm ngược Tết: trả lời nhanh", () => {
  it("23/12/2026 → Tết 06/02/2027: 6 chủ nhật (27/12, 3/1, 10/1, 17/1, 24/1, 31/1), không có 30 Tết", () => {
    const view = tetView({ day: 23, month: 12, year: 2026 });
    expect(view.tet).toEqual({ day: 6, month: 2, year: 2027 });
    expect(view.sundaysLeft).toBe(6);
    expect(view.giaoThuaLunarDay).toBe(29);
  });

  it("đếm chủ nhật: không tính 2 đầu mốc", () => {
    // 27/12/2026 là chủ nhật
    expect(sundaysBetween({ day: 27, month: 12, year: 2026 }, { day: 3, month: 1, year: 2027 })).toBe(0);
    expect(sundaysBetween({ day: 26, month: 12, year: 2026 }, { day: 28, month: 12, year: 2026 })).toBe(1);
    expect(sundaysBetween({ day: 26, month: 12, year: 2026 }, { day: 27, month: 12, year: 2026 })).toBe(0);
    expect(sundaysBetween({ day: 1, month: 12, year: 2026 }, { day: 1, month: 12, year: 2026 })).toBe(0);
  });

  it("brute force khớp 1–120 ngày", () => {
    const from = { day: 5, month: 1, year: 2026 };
    for (let n = 0; n <= 120; n++) {
      const d = new Date(Date.UTC(2026, 0, 5 + n));
      let count = 0;
      for (let k = 1; k < n; k++) if (new Date(Date.UTC(2026, 0, 5 + k)).getUTCDay() === 0) count++;
      expect(sundaysBetween(from, { day: d.getUTCDate(), month: d.getUTCMonth() + 1, year: d.getUTCFullYear() })).toBe(count);
    }
  });
});
