import { describe, expect, it } from "vitest";
import { calculateAge } from "@/features/tinh-tuoi/age";
import { calculateAnniversary } from "@/features/dem-ngay-ky-niem/anniversary";
import { holidayService } from "@/lib/services/holiday-service";
import { formatSolar } from "@/lib/calendar/format";

describe("tính tuổi", () => {
  it("born on Tết 10/02/2024, today 15/12/2026", () => {
    const result = calculateAge(
      { day: 10, month: 2, year: 2024 },
      { day: 15, month: 12, year: 2026 },
    );
    expect(result.years).toBe(2);
    expect(result.months).toBe(10);
    expect(result.days).toBe(5);
    expect(result.lunarBirth).toEqual({ day: 1, month: 1, year: 2024, leap: false });
    expect(result.birthYearCanChi.label).toBe("Giáp Thìn");
    expect(result.napAm).toBe("Phú Đăng Hỏa");
    expect(result.tuoiMu).toBe(3); // 2026 − 2024 + 1
    expect(result.nextSolarBirthday).toEqual({ day: 10, month: 2, year: 2027 });
  });

  it("born 01/01/1990 (before Tết) belongs to Kỷ Tỵ 1989", () => {
    const result = calculateAge(
      { day: 1, month: 1, year: 1990 },
      { day: 15, month: 12, year: 2026 },
    );
    expect(result.lunarBirth.year).toBe(1989);
    expect(result.birthYearCanChi.label).toBe("Kỷ Tỵ");
    expect(result.years).toBe(36);
  });

  it("rejects a future birth date", () => {
    expect(() =>
      calculateAge({ day: 1, month: 1, year: 2030 }, { day: 15, month: 12, year: 2026 }),
    ).toThrow();
  });
});

describe("đếm ngày kỷ niệm", () => {
  it("14/12/2026 → 15/12/2026 is 1 day, 100-day milestone 24/03/2027", () => {
    const result = calculateAnniversary(
      { day: 14, month: 12, year: 2026 },
      { day: 15, month: 12, year: 2026 },
    );
    expect(result.elapsedDays).toBe(1);
    expect(result.inclusiveDays).toBe(2);
    const milestone100 = result.milestones.find((m) => m.days === 100);
    expect(milestone100?.date).toEqual({ day: 24, month: 3, year: 2027 });
    expect(result.nextAnniversary).toEqual({ day: 14, month: 12, year: 2027 });
    expect(result.nextAnniversaryNumber).toBe(1);
  });

  it("29/02/2024 anniversary falls on 28/02 in non-leap years", () => {
    const result = calculateAnniversary(
      { day: 29, month: 2, year: 2024 },
      { day: 1, month: 3, year: 2025 },
    );
    expect(result.years).toBe(1);
    expect(result.nextAnniversary).toEqual({ day: 28, month: 2, year: 2026 });
  });

  it("365-day milestone from 15/12/2025 lands 15/12/2026", () => {
    const result = calculateAnniversary(
      { day: 15, month: 12, year: 2025 },
      { day: 15, month: 12, year: 2026 },
    );
    expect(result.elapsedDays).toBe(365);
    expect(result.milestones.find((m) => m.days === 365)?.passed).toBe(true);
    expect(result.daysToNextAnniversary).toBe(0);
  });
});

describe("lịch ngày lễ Việt Nam", () => {
  const today = { day: 15, month: 12, year: 2026 };

  it("Tết Nguyên Đán 2027 = 06/02/2027, Giỗ Tổ 2026 = 26/04/2026", () => {
    const holidays2027 = holidayService.holidaysInYear(2027, today);
    const tet = holidays2027.find((h) => h.def.name === "Tết Nguyên Đán");
    expect(tet?.solar).toEqual({ day: 6, month: 2, year: 2027 });

    const holidays2026 = holidayService.holidaysInYear(2026, today);
    const gioTo = holidays2026.find((h) => h.def.name === "Giỗ Tổ Hùng Vương");
    // 10/3 âm lịch Bính Ngọ = 26/04/2026 dương lịch.
    expect(gioTo?.solar).toEqual({ day: 26, month: 4, year: 2026 });
    expect(gioTo?.lunar).toEqual({ day: 10, month: 3, year: 2026, leap: false });
  });

  it("Trung Thu 2026 = 25/09/2026 and list is sorted by solar date", () => {
    const holidays = holidayService.holidaysInYear(2026, today);
    const trungThu = holidays.find((h) => h.def.name === "Tết Trung Thu");
    expect(formatSolar(trungThu!.solar)).toBe("25/09/2026");
    const dates = holidays.map((h) => formatSolar(h.solar).split("/").reverse().join(""));
    expect([...dates].sort()).toEqual(dates);
    expect(holidays.length).toBeGreaterThanOrEqual(24);
  });

  it("next holiday after 15/12/2026 is Ngày toàn quốc kháng chiến 19/12/2026", () => {
    const next = holidayService.nextHoliday(today);
    expect(next.def.name).toBe("Ngày toàn quốc kháng chiến");
    expect(next.daysUntil).toBe(4);
  });
});
