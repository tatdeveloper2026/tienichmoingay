import { describe, expect, it } from "vitest";
import {
  addDays,
  diffDays,
  lunarMonthLength,
  lunarToSolar,
  solarToLunar,
} from "@/lib/calendar/lunar";
import { dayCanChi, trucOfDay } from "@/lib/calendar/canchi";
import { solarTermsOfYear, tietMonthChiIndex } from "@/lib/calendar/solar-terms";
import { tetMilestones } from "@/lib/calendar/detail";
import { elapsedYmd } from "@/lib/calendar/duration";
import { calculateAge } from "@/features/tinh-tuoi/age";
import { calculateAnniversary } from "@/features/dem-ngay-ky-niem/anniversary";
import type { SolarDate } from "@/lib/calendar/types";

describe("solarToLunar month-start correction", () => {
  it("07/05/2054 = 30/3 and 09/04/2062 = 30/2 âm lịch", () => {
    expect(solarToLunar({ day: 7, month: 5, year: 2054 })).toEqual({
      day: 30, month: 3, year: 2054, leap: false,
    });
    expect(solarToLunar({ day: 9, month: 4, year: 2062 })).toEqual({
      day: 30, month: 2, year: 2062, leap: false,
    });
  });

  it("every day 1900–2100 has lunar day 1–30 and round-trips", () => {
    let cursor: SolarDate = { day: 1, month: 1, year: 1900 };
    const end: SolarDate = { day: 31, month: 12, year: 2100 };
    const total = diffDays(cursor, end);
    let bad = 0;
    for (let i = 0; i <= total; i += 1) {
      const lunar = solarToLunar(cursor);
      if (lunar.day < 1 || lunar.day > 30) bad += 1;
      else {
        const back = lunarToSolar(lunar);
        if (!back || diffDays(back, cursor) !== 0) bad += 1;
      }
      cursor = addDays(cursor, 1);
    }
    expect(bad).toBe(0);
  }, 60_000);
});

describe("Tết milestones", () => {
  it("Ông Táo 2024 (tháng Chạp đủ 30 ngày) = 02/02/2024, not Tết − 7", () => {
    const m = tetMilestones(2024);
    expect(m.tet).toEqual({ day: 10, month: 2, year: 2024 });
    expect(m.ongTao).toEqual({ day: 2, month: 2, year: 2024 });
    expect(m.giaoThuaLunarDay).toBe(30);
    expect(m.giaoThua).toEqual({ day: 9, month: 2, year: 2024 });
  });

  it("Ông Táo 2027 = 23/12 âm năm 2026; giao thừa = ngày cuối tháng Chạp", () => {
    const m = tetMilestones(2027);
    expect(m.ongTao).toEqual(
      lunarToSolar({ day: 23, month: 12, year: 2026, leap: false }),
    );
    expect(m.giaoThuaLunarDay).toBe(lunarMonthLength(12, 2026, false));
    expect(m.ramThangGieng).toEqual(
      lunarToSolar({ day: 15, month: 1, year: 2027, leap: false }),
    );
  });
});

describe("trực theo tháng tiết khí", () => {
  it("06/01/2026 (sau Tiểu Hàn, tháng Sửu) là trực Bình", () => {
    expect(trucOfDay({ day: 6, month: 1, year: 2026 })).toBe("Bình");
  });

  it("tháng tiết đổi đúng ngày bắt đầu 12 tiết (2020–2030)", () => {
    for (let year = 2020; year <= 2030; year += 1) {
      const terms = solarTermsOfYear(year);
      const jie = terms.filter((t) =>
        ["Tiểu Hàn", "Lập Xuân", "Kinh Trập", "Thanh Minh", "Lập Hạ", "Mang Chủng",
          "Tiểu Thử", "Lập Thu", "Bạch Lộ", "Hàn Lộ", "Lập Đông", "Đại Tuyết"].includes(t.name),
      );
      expect(jie).toHaveLength(12);
      for (const term of jie) {
        const before = tietMonthChiIndex(addDays(term.date, -1));
        const on = tietMonthChiIndex(term.date);
        expect((before + 1) % 12).toBe(on);
      }
    }
    // Lập Xuân 04/02/2026 starts tháng Dần.
    expect(tietMonthChiIndex({ day: 3, month: 2, year: 2026 })).toBe(1);
    expect(tietMonthChiIndex({ day: 4, month: 2, year: 2026 })).toBe(2);
  });

  it("Kiến là ngày có chi trùng chi tháng tiết", () => {
    let cursor: SolarDate = { day: 1, month: 1, year: 2026 };
    for (let i = 0; i < 365; i += 1) {
      const isKien = dayCanChi(cursor).chiIndex === tietMonthChiIndex(cursor);
      expect(trucOfDay(cursor) === "Kiến").toBe(isKien);
      cursor = addDays(cursor, 1);
    }
  });
});

describe("y/m/d elapsed", () => {
  it("31/01 → 31/03/2020 = 2 tháng 0 ngày", () => {
    expect(elapsedYmd({ day: 31, month: 1, year: 2020 }, { day: 31, month: 3, year: 2020 }))
      .toEqual({ years: 0, months: 2, days: 0 });
    const age = calculateAge({ day: 31, month: 1, year: 2020 }, { day: 31, month: 3, year: 2020 });
    expect([age.years, age.months, age.days]).toEqual([0, 2, 0]);
    const ann = calculateAnniversary({ day: 31, month: 1, year: 2020 }, { day: 31, month: 3, year: 2020 });
    expect([ann.years, ann.months, ann.days]).toEqual([0, 2, 0]);
  });

  it("29/02/2000 → 29/03/2001 = 1 năm 1 tháng 0 ngày", () => {
    const age = calculateAge({ day: 29, month: 2, year: 2000 }, { day: 29, month: 3, year: 2001 });
    expect([age.years, age.months, age.days]).toEqual([1, 1, 0]);
    const ann = calculateAnniversary({ day: 29, month: 2, year: 2000 }, { day: 29, month: 3, year: 2001 });
    expect([ann.years, ann.months, ann.days]).toEqual([1, 1, 0]);
  });

  it("clamps to month end: 31/01 → 01/03/2020 = 1 tháng 1 ngày", () => {
    expect(elapsedYmd({ day: 31, month: 1, year: 2020 }, { day: 1, month: 3, year: 2020 }))
      .toEqual({ years: 0, months: 1, days: 1 });
  });
});

describe("sinh nhật âm lịch", () => {
  it("sinh ngày 30 âm: năm tháng đó thiếu → dùng ngày 29", () => {
    // Find a day-30 birth whose month has 29 days in the next lunar year.
    let birth: SolarDate | null = null;
    let cursor: SolarDate = { day: 1, month: 1, year: 1990 };
    for (let i = 0; i < 3000 && !birth; i += 1) {
      const lunar = solarToLunar(cursor);
      if (lunar.day === 30 && !lunar.leap && lunarMonthLength(lunar.month, lunar.year + 1, false) === 29) {
        birth = cursor;
      }
      cursor = addDays(cursor, 1);
    }
    expect(birth).not.toBeNull();
    const lunarBirth = solarToLunar(birth!);
    // "today" = day 1 of the birth month in the following lunar year.
    const today = lunarToSolar({ day: 1, month: lunarBirth.month, year: lunarBirth.year + 1, leap: false })!;
    const result = calculateAge(birth!, today);
    expect(result.nextLunarBirthday).toEqual(
      lunarToSolar({ day: 29, month: lunarBirth.month, year: lunarBirth.year + 1, leap: false }),
    );
  });

  it("sinh tháng nhuận: sinh nhật theo tháng thường", () => {
    const birth = lunarToSolar({ day: 10, month: 6, year: 2025, leap: true })!;
    const today: SolarDate = { day: 1, month: 1, year: 2026 };
    const result = calculateAge(birth, today);
    expect(result.lunarBirth.leap).toBe(true);
    expect(result.nextLunarBirthday).toEqual(
      lunarToSolar({ day: 10, month: 6, year: 2026, leap: false }),
    );
  });
});
