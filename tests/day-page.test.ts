import { describe, expect, it } from "vitest";
import { TRUC } from "@/lib/calendar/canchi";
import { dayDetail } from "@/lib/calendar/detail";
import {
  DAY_INDEX_WINDOW,
  DAY_ROBOTS_MARGIN,
  TRUC_ADVICE,
  allowsIndexRobots,
  clashChiOfDay,
  dayAnswer,
  dayDescription,
  dayFaqs,
  dayPath,
  dayTitle,
  dayVerdict,
  indexableDays,
  isIndexableDay,
  isValidDay,
  lunarPhrase,
  parseDayParam,
  prerenderDays,
} from "@/lib/calendar/day-page";
import { addDays } from "@/lib/calendar/lunar";

const TODAY = { day: 23, month: 12, year: 2026 };

describe("trang lịch âm từng ngày", () => {
  it("đường dẫn + đọc tham số", () => {
    expect(dayPath({ day: 6, month: 2, year: 2027 })).toBe("/lich-am/2027/thang-2/ngay-6");
    expect(parseDayParam("ngay-6")).toBe(6);
    expect(parseDayParam("ngay-31")).toBe(31);
    expect(parseDayParam("ngay-06")).toBeNull();
    expect(parseDayParam("ngay-0")).toBeNull();
    expect(parseDayParam("ngay-32")).toBeNull();
    expect(parseDayParam("6")).toBeNull();
    expect(isValidDay({ day: 30, month: 2, year: 2027 })).toBe(false);
    expect(isValidDay({ day: 29, month: 2, year: 2028 })).toBe(true);
    expect(isValidDay({ day: 1, month: 1, year: 2101 })).toBe(false);
  });

  it("cửa sổ index quanh hôm nay", () => {
    expect(isIndexableDay(TODAY, TODAY)).toBe(true);
    expect(isIndexableDay(addDays(TODAY, -DAY_INDEX_WINDOW.before), TODAY)).toBe(true);
    expect(isIndexableDay(addDays(TODAY, -DAY_INDEX_WINDOW.before - 1), TODAY)).toBe(false);
    expect(isIndexableDay(addDays(TODAY, DAY_INDEX_WINDOW.after), TODAY)).toBe(true);
    expect(isIndexableDay(addDays(TODAY, DAY_INDEX_WINDOW.after + 1), TODAY)).toBe(false);
    const days = indexableDays(TODAY);
    expect(days).toHaveLength(DAY_INDEX_WINDOW.before + DAY_INDEX_WINDOW.after + 1);
    expect(new Set(days.map(dayPath)).size).toBe(days.length);
  });

  it("robots index rộng hơn sitemap; trang dựng sẵn phủ hết cả hai", () => {
    const edge = DAY_INDEX_WINDOW.after + DAY_ROBOTS_MARGIN;
    expect(allowsIndexRobots(addDays(TODAY, edge), TODAY)).toBe(true);
    expect(allowsIndexRobots(addDays(TODAY, edge + 1), TODAY)).toBe(false);
    expect(allowsIndexRobots(addDays(TODAY, -DAY_INDEX_WINDOW.before - 1), TODAY)).toBe(false);
    // Deploy cách nhau ≤ 21 ngày: trang dựng ở lần trước, nay vừa vào sitemap, vẫn mang thẻ index.
    const later = addDays(TODAY, DAY_ROBOTS_MARGIN);
    const built = new Set(prerenderDays(TODAY).map(dayPath));
    for (const day of indexableDays(later)) {
      expect(allowsIndexRobots(day, TODAY)).toBe(true);
      expect(built.has(dayPath(day))).toBe(true);
    }
  });

  it("Tết 2027: 06/02/2027 là mùng 1 tháng Giêng năm Đinh Mùi, thứ Bảy", () => {
    const d = dayDetail({ day: 6, month: 2, year: 2027 });
    expect(lunarPhrase(d)).toBe("mùng 1 tháng Giêng năm Đinh Mùi");
    expect(dayAnswer(d)).toContain("Thứ bảy, 06/02/2027 dương lịch là mùng 1 tháng Giêng năm Đinh Mùi");
    expect(dayFaqs(d)[1]!.answer).toBe("Ngày 06/02/2027 là thứ bảy.");
  });

  it("đủ lời khuyên cho cả 12 trực", () => {
    for (const truc of TRUC) {
      expect(TRUC_ADVICE[truc], truc).toBeDefined();
    }
  });

  it("tuổi xung = chi đối (lục xung)", () => {
    for (let i = 0; i < 12; i += 1) {
      const d = dayDetail(addDays(TODAY, i));
      const pairs: Record<string, string> = { Tý: "Ngọ", Sửu: "Mùi", Dần: "Thân", Mão: "Dậu", Thìn: "Tuất", Tỵ: "Hợi" };
      const flipped = Object.fromEntries(Object.entries(pairs).map(([a, b]) => [b, a]));
      expect(clashChiOfDay(d)).toBe(pairs[d.dayCanChi.chi] ?? flipped[d.dayCanChi.chi]);
    }
  });

  it("hắc đạo luôn là ngày xấu", () => {
    for (let i = 0; i < 60; i += 1) {
      const d = dayDetail(addDays(TODAY, i));
      if (!d.than.hoangDao) expect(dayVerdict(d).label).toBe("xấu");
      else expect(dayVerdict(d).label).not.toBe("xấu");
    }
  });

  it("title ≤ 60, description ≤ 135 cho mọi ngày 2026–2028", () => {
    let d = { day: 1, month: 1, year: 2026 };
    for (let i = 0; i < 365 * 3; i += 1) {
      const detail = dayDetail(d);
      expect(Array.from(dayTitle(detail)).length, dayTitle(detail)).toBeLessThanOrEqual(60);
      expect(Array.from(dayDescription(detail)).length, dayDescription(detail)).toBeLessThanOrEqual(135);
      d = addDays(d, 1);
    }
  });
});
