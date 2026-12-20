import { describe, expect, it } from "vitest";
import { remainingUntil } from "@/features/dem-nguoc-tet/Countdown";

const TET_2027 = { day: 6, month: 2, year: 2027 };

describe("remainingUntil (đếm ngược Tết)", () => {
  it("07:00 20/12/2026 giờ VN → còn 47 ngày 17 giờ đến 00:00 06/02/2027", () => {
    const now = Date.parse("2026-12-20T07:00:00+07:00");
    expect(remainingUntil(TET_2027, now)).toEqual({ days: 47, hours: 17, minutes: 0, seconds: 0, passed: false });
  });

  it("dùng đúng mốc `now` truyền vào (không đọc Date.now)", () => {
    const a = remainingUntil(TET_2027, Date.parse("2026-12-20T21:14:00+07:00"));
    expect(a).toMatchObject({ days: 47, hours: 2, minutes: 46 });
  });

  it("đúng 00:00 mùng 1 Tết giờ VN → passed", () => {
    expect(remainingUntil(TET_2027, Date.parse("2027-02-06T00:00:00+07:00")).passed).toBe(true);
  });
});
