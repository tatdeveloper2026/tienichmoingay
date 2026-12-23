import { describe, expect, it } from "vitest";
import * as lite from "@/lib/validation/schemas";
import * as ref from "./zod-reference";

type Pair = { safeParse(x: unknown): { success: boolean; data?: unknown; error?: { issues: ReadonlyArray<{ message: string; path: ReadonlyArray<PropertyKey> }> } | undefined } };

function same(name: string, a: Pair, b: Pair, inputs: unknown[], opts: { messages?: boolean } = {}) {
  describe(name, () => {
    it.each(inputs.map((i) => [JSON.stringify(i) ?? String(i), i]))("%s", (_l, input) => {
      const x = a.safeParse(input);
      const y = b.safeParse(input);
      expect(x.success).toBe(y.success);
      if (x.success) expect(x.data).toEqual(y.data);
      else if (opts.messages) {
        // Same first message for each field the UI shows.
        const firstByPath = (issues: ReadonlyArray<{ message: string; path: ReadonlyArray<PropertyKey> }>) => {
          const m = new Map<string, string>();
          for (const i of issues) if (!m.has(String(i.path[0] ?? ""))) m.set(String(i.path[0] ?? ""), i.message);
          return Object.fromEntries(m);
        };
        expect(firstByPath(x.error!.issues)).toEqual(firstByPath(y.error!.issues));
      }
    });
  });
}

same("yearParam", lite.yearParamSchema, ref.yearParamSchema, ["2026", "1900", "2100", "1899", "2101", "26", "20a6", "", 2026, null, "02026"]);
same("isoDate", lite.isoDateSchema, ref.isoDateSchema, ["2026-12-23", "2027-02-29", "2028-02-29", "1899-12-31", "2100-12-31", "2026-13-01", "2026-00-10", "2026-1-1", "abc", "", 20261223, "2026-12-32"]);
same("solarDate", lite.solarDateSchema, ref.solarDateSchema, [{ day: 1, month: 1, year: 2026 }, { day: 31, month: 4, year: 2026 }, { day: 1.5, month: 1, year: 2026 }, { day: 1, month: 1 }, null]);
same("lunarDateInput", lite.lunarDateInputSchema, ref.lunarDateInputSchema, [
  { day: 1, month: 1, year: 2027, leap: false },
  { day: 30, month: 12, year: 2100, leap: true },
  { day: 0, month: 1, year: 2027, leap: false },
  { day: 31, month: 13, year: 1899, leap: false },
  { day: Number.NaN, month: 1, year: 2027, leap: false },
  { day: 1.5, month: 1, year: 2027, leap: false },
  { day: 1, month: 1, year: 2027, leap: "x" },
], { messages: true });
same("monthYear", lite.monthYearSchema, ref.monthYearSchema, [{ month: 1, year: 1900 }, { month: 13, year: 2026 }, { month: 1.5, year: 2026 }, { month: 6, year: Number.NaN }]);
same("goodDayPurpose", lite.goodDayPurposeSchema, ref.goodDayPurposeSchema, ["cuoi-hoi", "viec-chung", "abc", 1, null]);
same("goodDayRange", lite.goodDayRangeSchema, ref.goodDayRangeSchema, [30, 60, 90, 45, "30", null]);
same("dayOffset", lite.dayOffsetSchema, ref.dayOffsetSchema, [0, -36500, 36500, 36501, 1.2, Number.NaN, "5"]);
same("contactForm", lite.contactFormSchema, ref.contactFormSchema, [
  { name: "An", email: "a@b.vn", subject: "Hỏi lịch", message: "Nội dung đủ dài rồi" },
  { name: " A ", email: "a@b.vn", subject: "Hỏi lịch", message: "Nội dung đủ dài rồi" },
  { name: "Nguyễn Văn A", email: "sai-email", subject: "ab", message: "ngắn" },
  { name: "x".repeat(81), email: "a@b.vn", subject: "x".repeat(161), message: "x".repeat(1501) },
  { name: "Bình", email: "ten.ho+tag@gmail.com", subject: "  Tiêu đề  ", message: "  Nội dung có khoảng trắng  " },
  { name: "", email: "", subject: "", message: "" },
], { messages: true });
same("holidayFilter", lite.holidayFilterSchema, ref.holidayFilterSchema, [
  { query: " tết ", kind: "all", calendar: "lunar", year: 2027 },
  { query: "x".repeat(81), kind: "all", calendar: "all", year: 2027 },
  { query: "", kind: "abc", calendar: "all", year: 2027 },
  { query: "", kind: "quoc-te", calendar: "solar", year: 1899 },
]);
same("holidayFilter.shape.year", lite.holidayFilterSchema.shape.year, ref.holidayFilterSchema.shape.year, [2026, 1899, 2101, 2026.5]);
