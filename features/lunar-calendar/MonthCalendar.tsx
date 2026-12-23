"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { SolarDate } from "@/lib/calendar/types";
import { addDays, weekdayOf } from "@/lib/calendar/lunar";
import {
  calendarCellAriaLabel,
  calendarCellInfo,
  cellQualityLabel,
} from "@/lib/calendar/cell";
import { formatSolar } from "@/lib/calendar/format";
import { parseMonthYear } from "@/lib/validation/month-year";
import { Button, Card, Select } from "@/components/ui/primitives";
import { dayDetail } from "@/lib/calendar/detail";
import { DayDetailCard } from "./DayDetailCard";
import { dayPath } from "@/lib/calendar/day-page";
import { cn } from "@/components/ui/primitives";
import { useVietnamToday } from "@/lib/calendar/use-vietnam-today";

const WEEKDAY_HEADINGS = [
  { short: "T2", full: "Thứ hai" },
  { short: "T3", full: "Thứ ba" },
  { short: "T4", full: "Thứ tư" },
  { short: "T5", full: "Thứ năm" },
  { short: "T6", full: "Thứ sáu" },
  { short: "T7", full: "Thứ bảy" },
  { short: "CN", full: "Chủ nhật" },
] as const;
const YEARS = Array.from({ length: 201 }, (_, i) => 1900 + i);

function sameDate(a: SolarDate, b: SolarDate): boolean {
  return a.day === b.day && a.month === b.month && a.year === b.year;
}

/**
 * Interactive month calendar. Initial month/selection come from the
 * server so the first HTML already contains the real calendar;
 * interaction state stays on the client.
 */
export function MonthCalendar({
  initialMonth,
  initialYear,
  today: serverToday,
  showDetail = true,
  layout = "stack",
}: {
  initialMonth: number;
  initialYear: number;
  today: SolarDate;
  showDetail?: boolean;
  /** "side": calendar + detail panel side by side on desktop (lg+),
   * stacked on tablet/mobile. "stack": detail below the calendar. */
  layout?: "stack" | "side";
}) {
  // Server `today` may be stale (ISR cache, UTC server); the hook
  // switches to the real Vietnam date after hydration.
  const today = useVietnamToday(serverToday);
  const [view, setView] = useState({ month: initialMonth, year: initialYear });
  const [selected, setSelected] = useState<SolarDate>(serverToday);
  const [error, setError] = useState<string | null>(null);
  const [syncedToday, setSyncedToday] = useState<SolarDate>(serverToday);
  if (!sameDate(syncedToday, today)) {
    // "Today" moved (stale server value or midnight passed): follow it
    // if the user is still looking at the default selection.
    setSyncedToday(today);
    if (sameDate(selected, syncedToday)) {
      setSelected(today);
      if (view.month === syncedToday.month && view.year === syncedToday.year) {
        setView({ month: today.month, year: today.year });
      }
    }
  }

  const cells = useMemo(() => {
    const first: SolarDate = { day: 1, month: view.month, year: view.year };
    // Monday-first grid: offset of the 1st within its week.
    const offset = (weekdayOf(first) + 6) % 7;
    const start = addDays(first, -offset);
    return Array.from({ length: 42 }, (_, i) => {
      const solar = addDays(start, i);
      return {
        ...calendarCellInfo(solar),
        inMonth: solar.month === view.month,
        isToday: sameDate(solar, today),
      };
    });
  }, [view, today]);

  function moveMonth(delta: number) {
    const next = new Date(Date.UTC(view.year, view.month - 1 + delta, 1));
    const candidate = { month: next.getUTCMonth() + 1, year: next.getUTCFullYear() };
    const parsed = parseMonthYear(candidate);
    if (!parsed) {
      setError("Lịch chỉ tra cứu được từ năm 1900 đến 2100.");
      return;
    }
    setError(null);
    setView(parsed);
  }

  function jumpTo(month: number, year: number) {
    const parsed = parseMonthYear({ month, year });
    if (!parsed) {
      setError("Tháng hoặc năm không hợp lệ (1900–2100).");
      return;
    }
    setError(null);
    setView(parsed);
  }

  return (
    <div
      className={
        layout === "side" && showDetail
          ? "grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_380px]"
          : "space-y-5"
      }
    >
      <Card className="double-frame min-w-0 p-4 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="mr-auto font-serif text-xl font-bold text-night">
            Tháng {view.month} năm {view.year}
          </h3>
          <Button type="button" variant="secondary" onClick={() => moveMonth(-1)}>
            <span aria-hidden="true">←</span>
            <span className="sr-only">Tháng trước</span>
          </Button>
          <Button
            type="button"
            variant="secondary"
            onClick={() => {
              setView({ month: today.month, year: today.year });
              setSelected(today);
            }}
          >
            Hôm nay
          </Button>
          <Button type="button" variant="secondary" onClick={() => moveMonth(1)}>
            <span aria-hidden="true">→</span>
            <span className="sr-only">Tháng sau</span>
          </Button>
          <label className="sr-only" htmlFor="calendar-month">Chọn tháng</label>
          <Select
            id="calendar-month"
            value={view.month}
            onChange={(event) => jumpTo(Number(event.target.value), view.year)}
            className="min-w-28 flex-1 sm:w-auto sm:flex-none"
          >
            {Array.from({ length: 12 }, (_, i) => i + 1).map((month) => (
              <option key={month} value={month}>Tháng {month}</option>
            ))}
          </Select>
          <label className="sr-only" htmlFor="calendar-year">Chọn năm</label>
          <Select
            id="calendar-year"
            value={view.year}
            onChange={(event) => jumpTo(view.month, Number(event.target.value))}
            className="min-w-28 flex-1 sm:w-auto sm:flex-none"
          >
            {YEARS.map((year) => (
              <option key={year} value={year}>{year}</option>
            ))}
          </Select>
        </div>

        {error ? (
          <p role="alert" className="mt-3 text-sm text-primary">{error}</p>
        ) : null}

        <div className="mt-4 grid grid-cols-7 gap-1 rounded-xl bg-night px-1 py-1.5 text-center text-xs font-bold tracking-widest text-ivory/85">
          {WEEKDAY_HEADINGS.map((heading) => (
            <div key={heading.short} className={cn("py-1", heading.short === "CN" && "text-gold")}>
              <span className="sm:hidden">{heading.short}</span>
              <span className="hidden normal-case tracking-normal sm:inline">{heading.full}</span>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {cells.map((cell) => {
            const isSelected = sameDate(cell.solar, selected);
            const redNumber = cell.isSunday || cell.isMajorHoliday;
            return (
              <button
                key={formatSolar(cell.solar)}
                type="button"
                onClick={() => setSelected(cell.solar)}
                aria-pressed={isSelected}
                title={`${formatSolar(cell.solar)} · âm ${cell.lunar.day}/${cell.lunar.month} · ${cell.dayCanChiLabel}${cell.eventLabel ? ` · ${cell.eventLabel}` : ""} · ${cellQualityLabel(cell)}`}
                className={cn(
                  "flex min-h-24 min-w-0 flex-col rounded-xl border px-1 py-1 text-left transition-colors sm:min-h-24 sm:px-1.5 sm:py-1.5",
                  isSelected
                    ? "border-primary bg-primary text-white shadow-[0_10px_20px_-12px_rgba(180,35,44,0.9)]"
                    : "border-line/70 bg-paper/60 hover:border-gold hover:bg-gold/10",
                  !cell.inMonth && !isSelected && !cell.isToday && !cell.isMung1 && !cell.isRam && "calendar-outside",
                  cell.isToday && !isSelected && "border-gold-dark bg-gold/25 ring-2 ring-gold/60 ring-inset",
                  cell.isMung1 && !isSelected && !cell.isToday && "bg-gold/15 ring-1 ring-gold/80 ring-inset",
                  cell.isRam && !isSelected && !cell.isToday && "bg-primary/10 ring-1 ring-primary/50 ring-inset",
                )}
              >
                {/* Accessible name = full description below; the compact
                    visual text is hidden from AT (no aria-label, so no
                    label/content-name mismatch). */}
                <span className="sr-only">
                  {calendarCellAriaLabel(
                    cell,
                    formatSolar(cell.solar),
                    cell.isToday ? ["hôm nay"] : [],
                  )}
                </span>
                <span aria-hidden="true" className="flex w-full items-start justify-between gap-0.5">
                  <span
                    className={cn(
                      "font-serif text-base leading-5 font-bold sm:text-xl sm:leading-6",
                      redNumber && !isSelected && "text-primary",
                      !redNumber && !cell.inMonth && !isSelected && "text-[#6b6257]",
                    )}
                  >
                    {String(cell.solar.day).padStart(2, "0")}
                  </span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "mt-1 h-1.5 w-1.5 shrink-0 rounded-full sm:h-2 sm:w-2",
                      cell.quality === "hoang-dao"
                        ? isSelected ? "bg-[#f5d78e]" : "bg-jade"
                        : isSelected ? "bg-[#e8e2d6]" : "bg-[#6f6a61]",
                    )}
                  />
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "w-full text-right text-[10px] leading-3 font-semibold sm:text-[11px] sm:leading-4",
                    isSelected
                      ? "text-white/90"
                      : cell.isMung1 || cell.isRam
                        ? "text-primary"
                        : "text-muted",
                  )}
                >
                  {cell.isMung1
                    ? `${cell.lunar.day}/${cell.lunar.month}${cell.lunar.leap ? " nhuận" : ""}`
                    : cell.lunar.day}
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "w-full text-center text-[9px] leading-3 sm:text-[11px] sm:leading-4",
                    isSelected ? "text-white/85" : "text-muted",
                  )}
                >
                  <span className="block sm:inline">{cell.dayCanChiLabel.split(" ")[0]}</span>{" "}
                  <span className="block sm:inline">{cell.dayCanChiLabel.split(" ")[1]}</span>
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "mt-auto line-clamp-3 w-full text-center text-[8.5px] leading-[10px] sm:line-clamp-3 font-semibold break-words sm:text-[10px] sm:leading-3.5",
                    isSelected ? "text-ivory" : "text-primary",
                  )}
                >
                  <span className="sm:hidden">
                    {cell.eventLabel ?? (cell.isToday ? "Hôm nay" : "\u00a0")}
                  </span>
                  <span className="hidden sm:inline">
                    {cell.eventFullLabel ?? (cell.isToday ? "Hôm nay" : "\u00a0")}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
        <ul className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted" aria-label="Chú thích lịch tháng">
          <li className="flex items-center gap-1.5">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-jade" />
            Ngày hoàng đạo (tham khảo)
          </li>
          <li className="flex items-center gap-1.5">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#6f6a61]" />
            Ngày hắc đạo (tham khảo)
          </li>
          <li>Ô viền vàng: hôm nay · nền vàng nhạt: mùng 1 · nền đỏ nhạt: ngày rằm · nền be gạch chéo: ngày ngoài tháng</li>
        </ul>
        <p className="mt-3 text-xs leading-5 text-muted">
          Mỗi ô gồm ngày dương, ngày âm nhỏ góc phải (dạng ngày/tháng ở
          mùng 1), Can Chi của ngày và tên lễ/sự kiện chữ đỏ khi có. Chấm
          xanh ngọc/xám là ngày hoàng đạo/hắc đạo tham khảo theo 12 thần
          trực nhật (Thanh Long, Minh Đường, Kim Quỹ, Bảo Quang, Ngọc Đường,
          Tư Mệnh là hoàng đạo; 6 thần còn lại là hắc đạo), không phải kết
          luận tuyệt đối. Bấm vào
          một ngày để xem chi tiết Can Chi, trực, tiết khí và giờ hoàng
          đạo. Ngày âm tính thật theo thuật toán lịch Việt Nam, múi giờ
          Asia/Ho_Chi_Minh (UTC+7) — không dùng dữ liệu mẫu.
        </p>
      </Card>

      {showDetail ? (
        <div className={layout === "side" ? "min-w-0 lg:sticky lg:top-24" : undefined}>
          <DayDetailCard detail={dayDetail(selected)} />
          <p className="mt-3 text-sm">
            <Link href={dayPath(selected)} className="font-semibold text-primary">
              Xem trang ngày {formatSolar(selected)}: tốt xấu, việc nên làm, tuổi xung →
            </Link>
          </p>
        </div>
      ) : null}
    </div>
  );
}
