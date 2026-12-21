import { describe, expect, it } from "vitest";
import { parseMonthYear } from "@/lib/validation/month-year";
import { monthYearSchema } from "@/lib/validation/schemas";

describe("parseMonthYear (không Zod) khớp monthYearSchema", () => {
  const cases = [
    { month: 1, year: 1900 },
    { month: 12, year: 2100 },
    { month: 0, year: 2026 },
    { month: 13, year: 2026 },
    { month: 6, year: 1899 },
    { month: 6, year: 2101 },
    { month: 1.5, year: 2026 },
    { month: 6, year: Number.NaN },
  ];
  it.each(cases)("%o", (input) => {
    expect(parseMonthYear(input) !== null).toBe(monthYearSchema.safeParse(input).success);
  });
});
