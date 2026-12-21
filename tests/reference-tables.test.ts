import { describe, expect, test } from "vitest";
import { ageTable } from "@/features/tinh-tuoi/AgeTableSection";
import { isLeapYear, leapYearsBetween, MONTH_DAYS } from "@/features/tinh-so-ngay/DaysReference";
import { approxDuration } from "@/features/dem-ngay-ky-niem/AnniversaryReference";
import { jdFromDate, jdToDate } from "@/lib/calendar/lunar";

describe("bảng tuổi", () => {
  test("21/12/2026: năm âm 2026, sinh 2000 = Canh Thìn, Bạch Lạp Kim", () => {
    const view = ageTable({ day: 21, month: 12, year: 2026 });
    expect(view.lunarYear).toBe(2026);
    const row = view.decades.flatMap((d) => d.rows).find((r) => r.year === 2000)!;
    expect(row.canChi).toBe("Canh Thìn");
    expect(row.animal).toBe("Rồng");
    expect(row.napAm).toBe("Bạch Lạp Kim");
    expect(row.tuoiMu).toBe(27);
    expect(row.tuoiDuong).toBe(26);
    expect(view.decades[0]!.rows[0]!.year).toBe(2026);
    expect(view.decades.at(-1)!.rows.at(-1)!.year).toBe(1940);
  });
  test("trước Tết 2027 (01/02/2027) năm âm vẫn 2026", () => {
    const view = ageTable({ day: 1, month: 2, year: 2027 });
    expect(view.lunarYear).toBe(2026);
    const row = view.decades.flatMap((d) => d.rows).find((r) => r.year === 2000)!;
    expect(row.tuoiMu).toBe(27);
    expect(row.tuoiDuong).toBe(27);
  });
});

describe("số ngày", () => {
  test("tháng + năm nhuận", () => {
    expect(MONTH_DAYS.reduce((a, b) => a + b, 0)).toBe(365);
    expect(isLeapYear(2000)).toBe(true);
    expect(isLeapYear(2100)).toBe(false);
    expect(leapYearsBetween(2024, 2032)).toEqual([2024, 2028, 2032]);
  });
  test("ví dụ trong bài: 15/03 → 10/05 = 56 ngày", () => {
    expect(jdFromDate(10, 5, 2026) - jdFromDate(15, 3, 2026)).toBe(56);
  });
});

describe("kỷ niệm", () => {
  test("ví dụ trong bài từ 14/02/2026", () => {
    const start = jdFromDate(14, 2, 2026);
    expect(jdToDate(start + 100)).toMatchObject({ day: 25, month: 5, year: 2026 });
    expect(jdToDate(start + 365)).toMatchObject({ day: 14, month: 2, year: 2027 });
    expect(jdToDate(start + 1000)).toMatchObject({ day: 10, month: 11, year: 2028 });
  });
  test("quy đổi mốc", () => {
    expect(approxDuration(1000)).toBe("khoảng 2 năm 8 tháng");
    expect(approxDuration(10000)).toBe("khoảng 27 năm 4 tháng");
    expect(approxDuration(100)).toBe("khoảng 3 tháng");
  });
});
