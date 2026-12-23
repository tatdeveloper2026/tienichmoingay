import { isValidSolarDate } from "@/lib/calendar/lunar";

/**
 * Validators for every external input: route params, form fields and
 * tool inputs. Nothing from the URL, a form or storage is trusted until
 * it passes one of these.
 *
 * Hand-written instead of Zod: these run in client tools and Zod added
 * ~106 KB of JS to every tool page on phones (23/12/2026). Same
 * `safeParse` shape as Zod; `tests/schemas-parity.test.ts` checks the
 * results against the old Zod schemas (`tests/zod-reference.ts`).
 */

export interface Issue {
  message: string;
  path: string[];
}
export type ParseResult<T> =
  | { success: true; data: T; error?: undefined }
  | { success: false; data?: undefined; error: { issues: Issue[] } };
export interface Schema<T> {
  safeParse(input: unknown): ParseResult<T>;
}

const ok = <T,>(data: T): ParseResult<T> => ({ success: true, data });
const fail = (message: string, path: string[] = []): ParseResult<never> => ({
  success: false,
  error: { issues: [{ message, path }] },
});

function intInRange(min: number, max: number, messages: { type?: string; int?: string; min?: string; max?: string } = {}): Schema<number> {
  return {
    safeParse(input) {
      if (typeof input !== "number" || Number.isNaN(input)) return fail(messages.type ?? "Giá trị phải là số");
      if (!Number.isInteger(input)) return fail(messages.int ?? "Giá trị phải là số nguyên");
      if (input < min) return fail(messages.min ?? `Giá trị tối thiểu ${min}`);
      if (input > max) return fail(messages.max ?? `Giá trị tối đa ${max}`);
      return ok(input);
    },
  };
}

function oneOf<const T extends readonly (string | number)[]>(values: T): Schema<T[number]> {
  return {
    safeParse(input) {
      return (values as readonly unknown[]).includes(input) ? ok(input as T[number]) : fail("Giá trị không hợp lệ");
    },
  };
}

export const yearParamSchema: Schema<number> = {
  safeParse(input) {
    if (typeof input !== "string" || !/^\d{4}$/.test(input)) return fail("Năm phải gồm 4 chữ số");
    return intInRange(1900, 2100).safeParse(Number(input));
  },
};

interface SolarInput {
  day: number;
  month: number;
  year: number;
}

export const solarDateSchema: Schema<SolarInput> = {
  safeParse(input) {
    if (typeof input !== "object" || input === null) return fail("Ngày không hợp lệ");
    const { day, month, year } = input as Record<string, unknown>;
    for (const [value, min, max] of [[day, 1, 31], [month, 1, 12], [year, 1900, 2100]] as const) {
      if (!intInRange(min, max).safeParse(value).success) return fail("Ngày không hợp lệ");
    }
    const date = { day: day as number, month: month as number, year: year as number };
    return isValidSolarDate(date) ? ok(date) : fail("Ngày dương lịch không tồn tại");
  },
};

export const isoDateSchema: Schema<SolarInput> = {
  safeParse(input) {
    if (typeof input !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(input)) return fail("Ngày phải có dạng yyyy-mm-dd");
    const [year, month, day] = input.split("-").map(Number);
    return solarDateSchema.safeParse({ day: day ?? 0, month: month ?? 0, year: year ?? 0 });
  },
};

const NHAP_SO = "Vui lòng nhập số";

export const lunarDateInputSchema: Schema<{ day: number; month: number; year: number; leap: boolean }> = {
  safeParse(input) {
    if (typeof input !== "object" || input === null) return fail("Ngày âm không hợp lệ");
    const v = input as Record<string, unknown>;
    const checks: Array<[string, Schema<number>]> = [
      ["day", intInRange(1, 30, { type: NHAP_SO, int: "Ngày âm phải là số nguyên", min: "Ngày âm từ 1 đến 30", max: "Ngày âm từ 1 đến 30" })],
      ["month", intInRange(1, 12, { type: NHAP_SO, int: "Tháng âm phải là số nguyên", min: "Tháng âm từ 1 đến 12", max: "Tháng âm từ 1 đến 12" })],
      ["year", intInRange(1900, 2100, { type: NHAP_SO, int: "Năm phải là số nguyên", min: "Năm từ 1900 đến 2100", max: "Năm từ 1900 đến 2100" })],
    ];
    const issues: Issue[] = [];
    for (const [key, schema] of checks) {
      const r = schema.safeParse(v[key]);
      if (!r.success) issues.push({ message: r.error.issues[0]!.message, path: [key] });
    }
    if (typeof v.leap !== "boolean") issues.push({ message: "Giá trị tháng nhuận không hợp lệ", path: ["leap"] });
    if (issues.length) return { success: false, error: { issues } };
    return ok({ day: v.day as number, month: v.month as number, year: v.year as number, leap: v.leap as boolean });
  },
};

export const monthYearSchema: Schema<{ month: number; year: number }> = {
  safeParse(input) {
    if (typeof input !== "object" || input === null) return fail("Tháng không hợp lệ");
    const { month, year } = input as Record<string, unknown>;
    if (!intInRange(1, 12).safeParse(month).success || !intInRange(1900, 2100).safeParse(year).success) {
      return fail("Tháng không hợp lệ");
    }
    return ok({ month: month as number, year: year as number });
  },
};

export const goodDayPurposeSchema = oneOf(["cuoi-hoi", "khai-truong", "dong-tho", "xuat-hanh", "ky-ket", "viec-chung"] as const);

export const goodDayRangeSchema = oneOf([30, 60, 90] as const);

export const dayOffsetSchema = intInRange(-36500, 36500);

export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const EMAIL_RE = /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9-]*\.)+[A-Za-z]{2,}$/;

export const contactFormSchema: Schema<ContactFormValues> = {
  safeParse(input) {
    const v = (typeof input === "object" && input !== null ? input : {}) as Record<string, unknown>;
    const str = (x: unknown) => (typeof x === "string" ? x : "");
    const name = str(v.name).trim();
    const email = str(v.email);
    const subject = str(v.subject).trim();
    const message = str(v.message).trim();
    const issues: Issue[] = [];
    if (name.length < 2) issues.push({ message: "Vui lòng nhập họ tên", path: ["name"] });
    else if (name.length > 80) issues.push({ message: "Họ tên tối đa 80 ký tự", path: ["name"] });
    if (!EMAIL_RE.test(email)) issues.push({ message: "Email chưa đúng định dạng", path: ["email"] });
    if (email.length > 120) issues.push({ message: "Email tối đa 120 ký tự", path: ["email"] });
    if (subject.length < 3) issues.push({ message: "Vui lòng nhập tiêu đề", path: ["subject"] });
    else if (subject.length > 160) issues.push({ message: "Tiêu đề tối đa 160 ký tự", path: ["subject"] });
    if (message.length < 10) issues.push({ message: "Nội dung cần ít nhất 10 ký tự", path: ["message"] });
    else if (message.length > 1500) issues.push({ message: "Nội dung tối đa 1.500 ký tự", path: ["message"] });
    return issues.length ? { success: false, error: { issues } } : ok({ name, email, subject, message });
  },
};

/** Birth date for /tinh-tuoi: a real solar date, not in the future.
 * The future check needs "today", so it lives in the tool component
 * and in calculateAge(); the schema enforces shape and existence. */
export const birthDateSchema = isoDateSchema;

export const anniversaryDateSchema = isoDateSchema;

export interface HolidayFilter {
  query: string;
  kind: "all" | "quoc-gia" | "truyen-thong" | "quoc-te";
  calendar: "all" | "solar" | "lunar";
  year: number;
}

const holidayYear = intInRange(1900, 2100);
const holidayKind = oneOf(["all", "quoc-gia", "truyen-thong", "quoc-te"] as const);
const holidayCalendar = oneOf(["all", "solar", "lunar"] as const);

export const holidayFilterSchema: Schema<HolidayFilter> & { shape: { year: Schema<number> } } = {
  shape: { year: holidayYear },
  safeParse(input) {
    if (typeof input !== "object" || input === null) return fail("Bộ lọc không hợp lệ");
    const v = input as Record<string, unknown>;
    if (typeof v.query !== "string") return fail("Bộ lọc không hợp lệ", ["query"]);
    const query = v.query.trim();
    if (query.length > 80) return fail("Bộ lọc không hợp lệ", ["query"]);
    const kind = holidayKind.safeParse(v.kind);
    const calendar = holidayCalendar.safeParse(v.calendar);
    const year = holidayYear.safeParse(v.year);
    if (!kind.success || !calendar.success || !year.success) return fail("Bộ lọc không hợp lệ");
    return ok({ query, kind: kind.data, calendar: calendar.data, year: year.data });
  },
};
