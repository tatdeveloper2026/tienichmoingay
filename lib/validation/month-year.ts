/**
 * Month/year guard for the month calendar (home + /lich-am).
 *
 * Same rule as `monthYearSchema` in schemas.ts, but without Zod: the
 * calendar is a client component on the two most visited pages and
 * importing Zod added ~31 KB gzip of JS before LCP. Inputs here only
 * come from our own <select> options and month arithmetic.
 * Kept in sync with the schema by tests/month-year.test.ts.
 */
export interface MonthYear {
  month: number;
  year: number;
}

export function parseMonthYear(value: MonthYear): MonthYear | null {
  const { month, year } = value;
  if (!Number.isInteger(month) || month < 1 || month > 12) return null;
  if (!Number.isInteger(year) || year < 1900 || year > 2100) return null;
  return { month, year };
}
