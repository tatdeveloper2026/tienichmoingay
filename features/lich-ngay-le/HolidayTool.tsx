"use client";

import { useMemo, useState } from "react";
import { SectionHeading } from "@/components/layout/Sections";
import { HOLIDAY_KIND_LABELS } from "@/lib/calendar/holidays";
import { formatLunar, formatSolar, WEEKDAYS } from "@/lib/calendar/format";
import type { SolarDate } from "@/lib/calendar/types";
import {
  holidayService,
  type HolidayOccurrence,
} from "@/lib/services/holiday-service";
import { holidayFilterSchema } from "@/lib/validation/schemas";
import { sameSolarDate, useVietnamToday } from "@/lib/calendar/use-vietnam-today";
import {
  Badge,
  Button,
  Card,
  FieldError,
  Input,
  Label,
  Select,
  StateBlock,
} from "@/components/ui/primitives";

const YEARS = Array.from({ length: 201 }, (_, i) => 1900 + i);

function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d");
}

export function HolidayTool({
  today: serverToday,
  initialYear,
  initialHolidays: serverHolidays,
  nextHoliday: serverNextHoliday,
}: {
  today: SolarDate;
  initialYear: number;
  initialHolidays: HolidayOccurrence[];
  nextHoliday: HolidayOccurrence;
}) {
  // Server props may come from a stale ISR page: once hydrated, recompute
  // "days until" and the next holiday for the real Vietnam date.
  const today = useVietnamToday(serverToday);
  const isServerDay = sameSolarDate(today, serverToday);
  const initialHolidays = useMemo(
    () => (isServerDay ? serverHolidays : holidayService.holidaysInYear(initialYear, today)),
    [isServerDay, serverHolidays, initialYear, today],
  );
  const nextHoliday = useMemo(
    () => (isServerDay ? serverNextHoliday : holidayService.nextHoliday(today)),
    [isServerDay, serverNextHoliday, today],
  );
  const [year, setYear] = useState(initialYear);
  const [syncedYear, setSyncedYear] = useState(serverToday.year);
  if (today.year !== syncedYear) {
    // New year since the page was cached: follow it while untouched.
    if (year === syncedYear) setYear(today.year);
    setSyncedYear(today.year);
  }
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<"all" | "quoc-gia" | "truyen-thong" | "quoc-te">("all");
  const [calendar, setCalendar] = useState<"all" | "solar" | "lunar">("all");
  const [error, setError] = useState<string | null>(null);

  const holidays = useMemo(() => {
    const parsed = holidayFilterSchema.safeParse({ query, kind, calendar, year });
    if (!parsed.success) return [];
    const all =
      year === initialYear
        ? initialHolidays
        : holidayService.holidaysInYear(year, today);
    const q = normalize(parsed.data.query);
    return all.filter((item) => {
      if (parsed.data.kind !== "all" && item.def.kind !== parsed.data.kind) return false;
      if (parsed.data.calendar !== "all" && item.def.calendar !== parsed.data.calendar) return false;
      if (q && !normalize(item.def.name).includes(q)) return false;
      return true;
    });
  }, [query, kind, calendar, year, initialYear, initialHolidays, today]);

  function changeYear(nextYear: number) {
    const parsed = holidayFilterSchema.shape.year.safeParse(nextYear);
    if (!parsed.success) {
      setError("Năm tra cứu từ 1900 đến 2100.");
      return;
    }
    setError(null);
    setYear(parsed.data);
  }

  return (
    <div className="space-y-6">
      <Card className="border-gold/50 bg-gold/10 p-5 sm:p-6">
        <p className="text-xs font-bold tracking-[0.18em] text-gold uppercase">
          Ngày lễ sắp tới
        </p>
        <div className="mt-2 flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="text-2xl font-extrabold">{nextHoliday.def.name}</h2>
          <p className="text-lg font-bold text-primary">
            {nextHoliday.daysUntil === 0
              ? "Hôm nay"
              : `Còn ${nextHoliday.daysUntil} ngày`}
          </p>
        </div>
        <p className="mt-1 text-sm text-muted">
          {WEEKDAYS[nextHoliday.weekday]}, {formatSolar(nextHoliday.solar)} dương
          lịch · âm lịch {formatLunar(nextHoliday.lunar)} ·{" "}
          {nextHoliday.def.description}
        </p>
      </Card>

      <Card className="p-5 sm:p-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Label htmlFor="holiday-year">Năm</Label>
            <Select
              id="holiday-year"
              value={year}
              onChange={(event) => changeYear(Number(event.target.value))}
            >
              {YEARS.map((y) => (
                <option key={y} value={y}>{y}</option>
              ))}
            </Select>
          </div>
          <div>
            <Label htmlFor="holiday-kind">Loại ngày lễ</Label>
            <Select
              id="holiday-kind"
              value={kind}
              onChange={(event) => setKind(event.target.value as typeof kind)}
            >
              <option value="all">Tất cả</option>
              <option value="quoc-gia">Ngày lễ quốc gia</option>
              <option value="truyen-thong">Lễ truyền thống</option>
              <option value="quoc-te">Ngày quốc tế / kỷ niệm</option>
            </Select>
          </div>
          <div>
            <Label htmlFor="holiday-calendar">Theo lịch</Label>
            <Select
              id="holiday-calendar"
              value={calendar}
              onChange={(event) => setCalendar(event.target.value as typeof calendar)}
            >
              <option value="all">Âm và dương</option>
              <option value="solar">Dương lịch</option>
              <option value="lunar">Âm lịch</option>
            </Select>
          </div>
          <div>
            <Label htmlFor="holiday-query">Tìm ngày lễ</Label>
            <Input
              id="holiday-query"
              type="search"
              placeholder="Ví dụ: Trung Thu, Quốc khánh…"
              value={query}
              maxLength={80}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>
        </div>
        <FieldError message={error ?? undefined} />
        <div className="mt-4 flex flex-wrap gap-2">
          <Button type="button" variant="secondary" onClick={() => changeYear(year - 1)}>
            ← Năm trước
          </Button>
          <Button type="button" variant="secondary" onClick={() => changeYear(today.year)}>
            Năm nay
          </Button>
          <Button type="button" variant="secondary" onClick={() => changeYear(year + 1)}>
            Năm sau →
          </Button>
        </div>
      </Card>

      {holidays.length === 0 ? (
        <StateBlock
          kind="empty"
          title="Không tìm thấy ngày lễ phù hợp"
          description="Thử xóa từ khóa tìm kiếm hoặc chọn lại loại ngày lễ và năm khác."
        />
      ) : (
        <section aria-labelledby="holiday-list">
          <SectionHeading id="holiday-list">Ngày lễ năm {year} ({holidays.length})</SectionHeading>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2">
            {holidays.map((item) => (
              <li key={`${item.def.name}-${formatSolar(item.solar)}`}>
                <Card className="h-full p-5">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h3 className="font-bold">{item.def.name}</h3>
                    <Badge tone={item.daysUntil >= 0 ? "red" : "neutral"}>
                      {item.daysUntil === 0
                        ? "Hôm nay"
                        : item.daysUntil > 0
                          ? `Còn ${item.daysUntil} ngày`
                          : `Đã qua ${Math.abs(item.daysUntil)} ngày`}
                    </Badge>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    {WEEKDAYS[item.weekday]}, {formatSolar(item.solar)} dương lịch ·
                    âm lịch {formatLunar(item.lunar)}
                  </p>
                  <p className="mt-1 text-sm leading-6 text-muted">{item.def.description}</p>
                  <p className="mt-3 flex flex-wrap gap-2">
                    <Badge>{HOLIDAY_KIND_LABELS[item.def.kind]}</Badge>
                    <Badge tone="neutral">
                      {item.def.calendar === "lunar"
                        ? `${item.def.day}/${item.def.month} âm lịch`
                        : `${item.def.day}/${item.def.month} dương lịch`}
                    </Badge>
                    {item.def.statutory ? <Badge tone="red">Ngày lễ chính thức</Badge> : null}
                  </p>
                </Card>
              </li>
            ))}
          </ul>
        </section>
      )}

      <p className="text-xs leading-5 text-muted">
        Danh sách gồm các ngày lễ cố định theo dương lịch và âm lịch (ngày âm
        quy đổi bằng thuật toán thật, múi giờ Asia/Ho_Chi_Minh). Lịch nghỉ lễ
        chính thức và ngày nghỉ bù do Chính phủ công bố hằng năm — trang này
        không tự suy ra lịch nghỉ bù.
      </p>
    </div>
  );
}
