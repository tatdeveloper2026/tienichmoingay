import { describe, expect, it } from "vitest";
import { calendarCellInfo, cellQualityLabel } from "@/lib/calendar/cell";
import { holidayDefsOf, holidaysOf } from "@/lib/calendar/holidays";
import { solarToLunar } from "@/lib/calendar/lunar";

describe("month calendar cell info — December 2026", () => {
  it("01/12/2026 = âm 23/10, ngày Kỷ Dậu, phòng chống AIDS", () => {
    const cell = calendarCellInfo({ day: 1, month: 12, year: 2026 });
    expect(cell.lunar).toEqual({ day: 23, month: 10, year: 2026, leap: false });
    // 02/12 is Canh Tuất (as in the reference calendar); 01/12 is the
    // previous day in the 60-day cycle.
    expect(cell.dayCanChiLabel).toBe("Kỷ Dậu");
    expect(cell.eventLabel).toBe("Phòng chống AIDS");
    expect(cell.holidayNames).toContain("Ngày thế giới phòng chống AIDS");
  });

  it("02/12/2026 = âm 24/10, ngày Canh Tuất", () => {
    const cell = calendarCellInfo({ day: 2, month: 12, year: 2026 });
    expect(cell.lunar.day).toBe(24);
    expect(cell.lunar.month).toBe(10);
    expect(cell.dayCanChiLabel).toBe("Canh Tuất");
  });

  it("09/12/2026 = mùng 1/11 with Ngày mùng 1 label", () => {
    const cell = calendarCellInfo({ day: 9, month: 12, year: 2026 });
    expect(cell.lunar).toEqual({ day: 1, month: 11, year: 2026, leap: false });
    expect(cell.isMung1).toBe(true);
    expect(cell.eventLabel).toBe("Ngày mùng 1");
  });

  it("16/12/2026 = âm 8/11, ngày Giáp Tý, Kim Quỹ hoàng đạo", () => {
    const cell = calendarCellInfo({ day: 16, month: 12, year: 2026 });
    expect(cell.lunar.day).toBe(8);
    expect(cell.lunar.month).toBe(11);
    expect(cell.dayCanChiLabel).toBe("Giáp Tý");
    expect(cell.truc).toBe("Kiến");
    expect(cell.than).toBe("Kim Quỹ");
    expect(cell.quality).toBe("hoang-dao");
    expect(cellQualityLabel(cell)).toBe("Ngày Kim Quỹ hoàng đạo (tham khảo)");
  });

  it("19/12, 22/12, 23/12, 25/12 labels match the reference month", () => {
    const resistance = calendarCellInfo({ day: 19, month: 12, year: 2026 });
    expect(resistance.lunar.day).toBe(11);
    expect(resistance.eventLabel).toBe("Kháng chiến");
    expect(resistance.eventFullLabel).toBe("Ngày toàn quốc kháng chiến");

    const army = calendarCellInfo({ day: 22, month: 12, year: 2026 });
    expect(army.lunar.day).toBe(14);
    expect(army.eventLabel).toBe("QĐND VN");
    expect(army.eventFullLabel).toBe("Ngày thành lập Quân đội nhân dân Việt Nam");

    const ram = calendarCellInfo({ day: 23, month: 12, year: 2026 });
    expect(ram.lunar.day).toBe(15);
    expect(ram.isRam).toBe(true);
    expect(ram.eventLabel).toBe("Ngày rằm");

    const christmas = calendarCellInfo({ day: 25, month: 12, year: 2026 });
    expect(christmas.lunar.day).toBe(17);
    expect(christmas.eventLabel).toBe("Giáng sinh");
    expect(christmas.eventFullLabel).toBe("Lễ Giáng sinh");
    expect(christmas.isSunday).toBe(false);
  });

  it("Sundays and statutory holidays are flagged for red numbers", () => {
    // 06/12/2026 is a Sunday; 02/09 is statutory Quốc khánh.
    expect(calendarCellInfo({ day: 6, month: 12, year: 2026 }).isSunday).toBe(true);
    const quocKhanh = calendarCellInfo({ day: 2, month: 9, year: 2026 });
    expect(quocKhanh.isMajorHoliday).toBe(true);
    expect(quocKhanh.eventLabel).toBe("Quốc khánh");
  });

  it("hoàng/hắc đạo follows the 12 thần, not the trực score", () => {
    // 10/12/2026: trực Phá but Tư Mệnh hoàng đạo (xemngay, xemlicham,
    // lichvannien365 agree).
    const pha = calendarCellInfo({ day: 10, month: 12, year: 2026 });
    expect(pha.truc).toBe("Phá");
    expect(pha.than).toBe("Tư Mệnh");
    expect(pha.quality).toBe("hoang-dao");
    // 18/12/2026: Bạch Hổ hắc đạo.
    const bachHo = calendarCellInfo({ day: 18, month: 12, year: 2026 });
    expect(bachHo.quality).toBe("hac-dao");
  });
});

describe("Vietnamese commemorative days in the holiday dataset", () => {
  it.each([
    [{ day: 3, month: 2, year: 2026 }, "Ngày thành lập Đảng Cộng sản Việt Nam"],
    [{ day: 27, month: 2, year: 2026 }, "Ngày Thầy thuốc Việt Nam"],
    [{ day: 26, month: 3, year: 2026 }, "Ngày thành lập Đoàn TNCS Hồ Chí Minh"],
    [{ day: 21, month: 6, year: 2026 }, "Ngày Báo chí Cách mạng Việt Nam"],
    [{ day: 28, month: 6, year: 2026 }, "Ngày Gia đình Việt Nam"],
    [{ day: 19, month: 8, year: 2026 }, "Ngày Cách mạng tháng Tám thành công"],
    [{ day: 10, month: 10, year: 2026 }, "Ngày Giải phóng Thủ đô"],
    [{ day: 13, month: 10, year: 2026 }, "Ngày Doanh nhân Việt Nam"],
    [{ day: 9, month: 11, year: 2026 }, "Ngày Pháp luật Việt Nam"],
    [{ day: 1, month: 12, year: 2026 }, "Ngày thế giới phòng chống AIDS"],
    [{ day: 19, month: 12, year: 2026 }, "Ngày toàn quốc kháng chiến"],
    [
      { day: 22, month: 12, year: 2026 },
      "Ngày thành lập Quân đội nhân dân Việt Nam",
    ],
  ])("%o is %s", (solar, name) => {
    expect(holidaysOf(solar, solarToLunar(solar))).toContain(name);
    expect(
      holidayDefsOf(solar, solarToLunar(solar)).map((def) => def.name),
    ).toContain(name);
  });

  it("named lunar holiday wins over generic rằm label (Trung Thu)", () => {
    // Tết Trung Thu 2026 = 25/09/2026, rằm tháng 8.
    const cell = calendarCellInfo({ day: 25, month: 9, year: 2026 });
    expect(cell.isRam).toBe(true);
    expect(cell.eventLabel).toBe("Tết Trung Thu");
  });
});
