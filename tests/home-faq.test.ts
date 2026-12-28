import { describe, expect, it } from "vitest";
import { TODAY_TEXT } from "@/lib/seo/today-text";

const d = (year: number, month: number, day: number) => ({ year, month, day });

describe("FAQ trang chủ theo ngày hôm nay", () => {
  it("nay là ngày gì âm lịch: ngày thường, Rằm, mùng 1", () => {
    expect(TODAY_TEXT.homeFaqWhatDay(d(2026, 12, 28))).toBe(
      "Hôm nay thứ hai 28/12/2026 là ngày 20 tháng 11 âm lịch, ngày Bính Tý. Còn 11 ngày nữa là mùng 1 tháng 12 âm lịch (thứ sáu 08/01/2027).",
    );
    expect(TODAY_TEXT.homeFaqWhatDay(d(2026, 12, 23))).toMatch(/là Rằm \(15\) tháng 11 .*Còn 16 ngày nữa là mùng 1/);
    expect(TODAY_TEXT.homeFaqWhatDay(d(2027, 2, 6))).toMatch(/là mùng 1 tháng 1 .*Còn 14 ngày nữa là Rằm tháng 1 /);
  });

  it("giờ đẹp: đủ 6 giờ hoàng đạo", () => {
    const text = TODAY_TEXT.homeFaqGoodHours(d(2026, 12, 28));
    expect(text.match(/\(\d\d:\d\d–\d\d:\d\d\)/g)).toHaveLength(6);
    expect(text).toContain("Tý (23:00–01:00)");
  });
});
