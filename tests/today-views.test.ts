import { describe, expect, it } from "vitest";
import { lichAmTodayView, lunarMonthsInSolarMonth, tetView } from "@/lib/calendar/today-views";
import { TODAY_TEXT } from "@/lib/seo/today-text";
import {
  MAILTO_MAX_LENGTH,
  fullMailtoOrNull,
  mailtoHref,
} from "@/lib/contact/mailto";

const DEC_17_2026 = { day: 17, month: 12, year: 2026 };

describe("today view models (client-recomputed)", () => {
  it("December 2026 holds lunar months 10 and 11; month 11 is current on 17/12", () => {
    const months = lunarMonthsInSolarMonth(12, 2026);
    expect(months.map((m) => m.month)).toEqual([10, 11]);
    expect(months[1]?.firstSolar).toEqual({ day: 9, month: 12, year: 2026 });
    const view = lichAmTodayView(DEC_17_2026);
    expect(view.currentIndex).toBe(1);
    expect(view.upcoming).toHaveLength(4);
    expect(view.upcoming[0]?.lunar.day).toBe(15);
  });

  it("a solar month can straddle the lunar new year", () => {
    // Tết 2027 is 06/02/2027: February holds tháng Chạp + tháng Giêng.
    const months = lunarMonthsInSolarMonth(2, 2027);
    expect(months.map((m) => m.month)).toEqual([12, 1]);
    expect(months[1]?.firstSolar).toEqual({ day: 6, month: 2, year: 2027 });
  });

  it("tetView counts down to Tết 2027, stays on Tết day, then moves on", () => {
    const before = tetView(DEC_17_2026);
    expect(before.tet).toEqual({ day: 6, month: 2, year: 2027 });
    expect(before.lunarYear).toBe(2027);
    expect(before.canChi).toBe("Đinh Mùi");
    expect(before.daysLeft).toBe(51);
    expect(before.milestones).toHaveLength(4);
    expect(before.upcomingTets[0]?.date).toEqual(before.tet);

    const onTet = tetView({ day: 6, month: 2, year: 2027 });
    expect(onTet.lunarYear).toBe(2027);
    expect(onTet.daysLeft).toBe(0);

    const after = tetView({ day: 7, month: 2, year: 2027 });
    expect(after.lunarYear).toBe(2028);
    expect(after.tet).toEqual({ day: 26, month: 1, year: 2028 });
  });

  it("today texts follow the given date", () => {
    expect(TODAY_TEXT.tetSubtitle(DEC_17_2026)).toContain("Còn 51 ngày nữa đến Tết 2027");
    expect(TODAY_TEXT.tetSubtitle({ day: 6, month: 2, year: 2027 })).toContain("là mùng 1 Tết 2027");
    expect(TODAY_TEXT.monthYear(DEC_17_2026)).toBe("12/2026");
    expect(TODAY_TEXT.kyNiemSubtitle(DEC_17_2026)).toContain("17/12/2026");
    expect(TODAY_TEXT.lichAmFaqMonth(DEC_17_2026)).toContain("Tháng 11 âm lịch");
    expect(TODAY_TEXT.ramSubtitle({ day: 9, month: 12, year: 2026 })).toContain("chính là hôm nay");
  });
});

describe("contact mailto length guard", () => {
  it("keeps short messages in the mailto body", () => {
    const href = fullMailtoOrNull("a@b.vn", "Góp ý", "Xin chào, lịch rất hữu ích.");
    expect(href).not.toBeNull();
    expect(href).toBe(mailtoHref("a@b.vn", "Góp ý", "Xin chào, lịch rất hữu ích."));
  });

  it("drops a long Vietnamese body that would exceed the URL limit", () => {
    const body = "Lịch âm hôm nay rất đẹp. ".repeat(60); // ~1,500 chars
    expect(mailtoHref("a@b.vn", "Góp ý", body).length).toBeGreaterThan(MAILTO_MAX_LENGTH);
    expect(fullMailtoOrNull("a@b.vn", "Góp ý", body)).toBeNull();
  });
});
