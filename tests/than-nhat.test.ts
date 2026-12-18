import { describe, expect, it } from "vitest";
import { THAN_NHAT, thanLabel, thanOfDay } from "@/lib/calendar/than";
import { isGoodDay, upcomingGoodDays } from "@/lib/calendar/detail";

/**
 * Reference values read 18/12/2026 from xemngay.com, xemlicham.com and
 * lichvannien365.com (all three agree on every date). Dates marked
 * "tiết ≠ âm" are where the tiết-khí month and the lunar month differ,
 * proving the sites use the lunar month; "nhuận" dates are leap months.
 */
const REFERENCE: Array<[string, string, boolean]> = [
  ["5/2/2026", "Thanh Long", true], // tiết ≠ âm (sau Lập Xuân, còn tháng Chạp)
  ["10/2/2026", "Bảo Quang", true], // tiết ≠ âm; xemlicham ghi "Kim Đường"
  ["16/2/2026", "Câu Trận", false], // tiết ≠ âm
  ["18/2/2026", "Câu Trận", false],
  ["30/1/2025", "Câu Trận", false], // tiết ≠ âm (tháng Giêng, trước Lập Xuân)
  ["1/2/2025", "Minh Đường", true], // tiết ≠ âm
  ["2/2/2025", "Thiên Hình", false], // tiết ≠ âm
  ["10/7/2025", "Bạch Hổ", false],
  ["30/7/2025", "Thiên Hình", false], // nhuận 6
  ["10/8/2025", "Minh Đường", true], // nhuận 6, tiết ≠ âm
  ["20/8/2025", "Câu Trận", false], // nhuận 6, tiết ≠ âm
  ["25/8/2025", "Thiên Hình", false],
  ["25/3/2023", "Kim Quỹ", true], // nhuận 2
  ["10/4/2023", "Thiên Lao", false], // nhuận 2, tiết ≠ âm
  ["15/4/2023", "Minh Đường", true], // nhuận 2, tiết ≠ âm
  ["1/6/2020", "Bảo Quang", true], // nhuận 4
  ["10/6/2020", "Thiên Hình", false], // nhuận 4, tiết ≠ âm
  ["7/12/2026", "Huyền Vũ", false], // tiết ≠ âm; xemngay ghi "Nguyên Vũ"
  ["10/12/2026", "Tư Mệnh", true],
  ["16/12/2026", "Kim Quỹ", true],
  ["18/12/2026", "Bạch Hổ", false],
  ["20/12/2026", "Thiên Lao", false],
];

function parse(date: string) {
  const [day, month, year] = date.split("/").map(Number);
  return { day: day!, month: month!, year: year! };
}

describe("12 thần trực nhật (ngày hoàng đạo / hắc đạo)", () => {
  it("has 6 hoàng đạo and 6 hắc đạo thần", () => {
    expect(THAN_NHAT).toHaveLength(12);
    expect(THAN_NHAT.filter((t) => t.hoangDao).map((t) => t.name)).toEqual([
      "Thanh Long", "Minh Đường", "Kim Quỹ", "Bảo Quang", "Ngọc Đường", "Tư Mệnh",
    ]);
  });

  it.each(REFERENCE)("%s → %s", (date, name, hoangDao) => {
    expect(thanOfDay(parse(date))).toEqual({ name, hoangDao });
  });

  it("thần advance one step per day within a lunar month", () => {
    const a = THAN_NHAT.findIndex((t) => t.name === thanOfDay(parse("16/12/2026")).name);
    const b = THAN_NHAT.findIndex((t) => t.name === thanOfDay(parse("17/12/2026")).name);
    expect(b).toBe((a + 1) % 12);
  });

  it("formats labels", () => {
    expect(thanLabel({ name: "Thanh Long", hoangDao: true })).toBe("Ngày Thanh Long hoàng đạo");
    expect(thanLabel({ name: "Bạch Hổ", hoangDao: false })).toBe("Ngày Bạch Hổ hắc đạo");
  });
});

describe("ngày tốt requires a hoàng đạo day", () => {
  it("every upcoming good day is hoàng đạo with score ≥ 70", () => {
    const days = upcomingGoodDays("cuoi-hoi", 90, parse("1/1/2027"));
    expect(days.length).toBeGreaterThan(0);
    for (const day of days) {
      expect(day.detail.than.hoangDao).toBe(true);
      expect(day.score).toBeGreaterThanOrEqual(70);
      expect(isGoodDay(day)).toBe(true);
      expect(day.reasons.some((r) => r.endsWith("hoàng đạo"))).toBe(true);
    }
  });
});
