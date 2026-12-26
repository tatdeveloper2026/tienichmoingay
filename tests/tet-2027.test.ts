import { describe, expect, it } from "vitest";
import {
  muiBirthYears,
  ongTaoDays,
  otherHolidays2027,
  tamTaiGroupsOf,
  tet2027HolidayRows,
  year2027Info,
} from "@/lib/calendar/tet-2027";

describe("lịch nghỉ Tết 2027", () => {
  const rows = tet2027HolidayRows();
  it("7 ngày 04/02 → 10/02/2027, 28 Chạp → mùng 5", () => {
    expect(rows).toHaveLength(7);
    expect(rows[0]).toMatchObject({ solarText: "04/02/2027", weekday: "Thứ năm" });
    expect(rows[0]!.lunarText).toContain("28 tháng Chạp");
    expect(rows[6]).toMatchObject({ solarText: "10/02/2027", weekday: "Thứ tư" });
    expect(rows[6]!.lunarText).toContain("mùng 5 tháng Giêng");
  });
  it("giao thừa 05/02, mùng 1 thứ Bảy 06/02, 2 ngày cuối tuần nghỉ bù", () => {
    expect(rows[1]!.note).toMatch(/Giao thừa/);
    expect(rows[2]).toMatchObject({ solarText: "06/02/2027", weekday: "Thứ bảy" });
    expect(rows[2]!.note).toMatch(/^Mùng 1 Tết/);
    expect(rows.filter((r) => r.note.includes("nghỉ bù"))).toHaveLength(2); // T7 06/02 + CN 07/02
  });
  it("lễ khác: Giỗ Tổ 2027 là ngày dương hợp lệ", () => {
    const list = otherHolidays2027();
    expect(list[0]!.text).toBe("Thứ sáu 01/01/2027");
    expect(list.find((x) => x.name.startsWith("Giỗ Tổ"))!.text).toMatch(/\/04\/2027$|\/03\/2027$/);
  });
});

describe("năm 2027 là năm con gì", () => {
  it("Đinh Mùi, Dê, Thiên Hà Thủy, 06/02/2027 → 25/01/2028", () => {
    const info = year2027Info();
    expect(info).toMatchObject({ canChi: "Đinh Mùi", animal: "Dê", napAm: "Thiên Hà Thủy" });
    expect(info.tet).toEqual({ day: 6, month: 2, year: 2027 });
    expect(info.lastDay).toEqual({ day: 25, month: 1, year: 2028 });
  });
  it("tam tai năm Mùi: Hợi, Mão, Mùi", () => {
    expect(tamTaiGroupsOf("Mùi")).toEqual(["Hợi", "Mão", "Mùi"]);
  });
  it("tuổi Mùi 1991 = Tân Mùi Lộ Bàng Thổ, 1979 = Kỷ Mùi Thiên Thượng Hỏa", () => {
    const y = muiBirthYears();
    expect(y.find((x) => x.year === 1991)).toMatchObject({ canChi: "Tân Mùi", napAm: "Lộ Bàng Thổ", tuoiMu: 37 });
    expect(y.find((x) => x.year === 1979)).toMatchObject({ canChi: "Kỷ Mùi", napAm: "Thiên Thượng Hỏa" });
    expect(y.at(-1)).toMatchObject({ year: 2027, canChi: "Đinh Mùi" });
  });
});

describe("cúng ông Công ông Táo 2027", () => {
  it("23 tháng Chạp = thứ Bảy 30/01/2027, bảng 20 → 23 Chạp", () => {
    const days = ongTaoDays();
    expect(days.map((d) => d.lunarDay)).toEqual([20, 21, 22, 23]);
    expect(days[3]).toMatchObject({ solarText: "30/01/2027", weekday: "Thứ bảy", main: true });
    for (const d of days) expect(d.allHours).toHaveLength(6);
  });
});
