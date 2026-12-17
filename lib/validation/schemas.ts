import { z } from "zod";
import { isValidSolarDate } from "@/lib/calendar/lunar";

/**
 * Zod schemas for every external input: route params, form fields and
 * tool inputs. Nothing from the URL, a form or storage is trusted
 * until it passes one of these.
 */

export const yearParamSchema = z
  .string()
  .regex(/^\d{4}$/, "Năm phải gồm 4 chữ số")
  .transform(Number)
  .pipe(z.number().int().min(1900).max(2100));

export const solarDateSchema = z
  .object({
    day: z.number().int().min(1).max(31),
    month: z.number().int().min(1).max(12),
    year: z.number().int().min(1900).max(2100),
  })
  .refine(isValidSolarDate, { message: "Ngày dương lịch không tồn tại" });

export const isoDateSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Ngày phải có dạng yyyy-mm-dd")
  .transform((value) => {
    const [year, month, day] = value.split("-").map(Number);
    return { day: day ?? 0, month: month ?? 0, year: year ?? 0 };
  })
  .pipe(solarDateSchema);

const NHAP_SO = "Vui lòng nhập số";

export const lunarDateInputSchema = z.object({
  day: z
    .number(NHAP_SO)
    .int("Ngày âm phải là số nguyên")
    .min(1, "Ngày âm từ 1 đến 30")
    .max(30, "Ngày âm từ 1 đến 30"),
  month: z
    .number(NHAP_SO)
    .int("Tháng âm phải là số nguyên")
    .min(1, "Tháng âm từ 1 đến 12")
    .max(12, "Tháng âm từ 1 đến 12"),
  year: z
    .number(NHAP_SO)
    .int("Năm phải là số nguyên")
    .min(1900, "Năm từ 1900 đến 2100")
    .max(2100, "Năm từ 1900 đến 2100"),
  leap: z.boolean("Giá trị tháng nhuận không hợp lệ"),
});

export const monthYearSchema = z.object({
  month: z.number().int().min(1).max(12),
  year: z.number().int().min(1900).max(2100),
});

export const goodDayPurposeSchema = z.enum([
  "cuoi-hoi",
  "khai-truong",
  "dong-tho",
  "xuat-hanh",
  "ky-ket",
  "viec-chung",
]);

export const goodDayRangeSchema = z.union([
  z.literal(30),
  z.literal(60),
  z.literal(90),
]);

export const dayOffsetSchema = z
  .number()
  .int()
  .min(-36500)
  .max(36500);

export const contactFormSchema = z.object({
  name: z.string().trim().min(2, "Vui lòng nhập họ tên").max(80, "Họ tên tối đa 80 ký tự"),
  email: z.email("Email chưa đúng định dạng").max(120, "Email tối đa 120 ký tự"),
  subject: z.string().trim().min(3, "Vui lòng nhập tiêu đề").max(160, "Tiêu đề tối đa 160 ký tự"),
  message: z
    .string()
    .trim()
    .min(10, "Nội dung cần ít nhất 10 ký tự")
    .max(1500, "Nội dung tối đa 1.500 ký tự"),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

/** Birth date for /tinh-tuoi: a real solar date, not in the future.
 * The future check needs "today", so it lives in the tool component
 * and in calculateAge(); the schema enforces shape and existence. */
export const birthDateSchema = isoDateSchema;

export const anniversaryDateSchema = isoDateSchema;

export const holidayFilterSchema = z.object({
  query: z.string().trim().max(80),
  kind: z.enum(["all", "quoc-gia", "truyen-thong", "quoc-te"]),
  calendar: z.enum(["all", "solar", "lunar"]),
  year: z.number().int().min(1900).max(2100),
});
export type HolidayFilter = z.infer<typeof holidayFilterSchema>;
