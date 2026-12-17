"use client";

import { useMemo, useState } from "react";
import type { SolarDate } from "@/lib/calendar/types";
import { addDays, weekdayOf } from "@/lib/calendar/lunar";
import {
  calendarCellAriaLabel,
  calendarCellInfo,
  DAY_QUALITY_LABELS,
} from "@/lib/calendar/cell";
import { dayDetail } from "@/lib/calendar/detail";
import { formatSolar } from "@/lib/calendar/format";
import { yearParamSchema } from "@/lib/validation/schemas";
import { Button, Card, Select } from "@/components/ui/primitives";
import { DayDetailCard } from "./DayDetailCard";
import { cn } from "@/components/ui/primitives";
import { sameSolarDate, useVietnamToday } from "@/lib/calendar/use-vietnam-today";

const YEARS = Array.from({ length: 201 }, (_, i) => 1900 + i);
const HEADINGS = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"] as const;

function MiniMonth({
  month,
  year,
  today,
  selected,
  onSelect,
}: {
  month: number;
  year: number;
  today: SolarDate;
  selected: SolarDate;
  onSelect: (date: SolarDate) => void;
}) {
  const cells = useMemo(() => {
    const first: SolarDate = { day: 1, month, year };
    const offset = (weekdayOf(first) + 6) % 7;
    const start = addDays(first, -offset);
    return Array.from({ length: 42 }, (_, i) => {
      const solar = addDays(start, i);
      return {
        ...calendarCellInfo(solar),
        inMonth: solar.month === month,
        isToday:
          solar.day === today.day && solar.month === today.month && solar.year === today.year,
      };
    });
  }, [month, year, today]);

  return (
    <Card className="p-4 transition hover:border-gold motion-reduce:transition-none">
      <h3 className="font-serif font-bold text-night">Tháng {month}/{year}</h3>
      <div className="mt-3 grid grid-cols-7 gap-0.5 rounded-lg bg-night px-0.5 py-1 text-center text-[11px] font-bold text-ivory/85">
        {HEADINGS.map((h) => (
          <div key={h} className={cn(h === "CN" && "text-gold")}>{h}</div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-0.5">
        {cells.map((cell) => {
          const isSelected =
            cell.solar.day === selected.day &&
            cell.solar.month === selected.month &&
            cell.solar.year === selected.year;
          const redNumber = cell.isSunday || cell.isMajorHoliday;
          return (
            <button
              key={formatSolar(cell.solar)}
              type="button"
              onClick={() => onSelect(cell.solar)}
              aria-pressed={isSelected}
              title={`${formatSolar(cell.solar)} · âm ${cell.lunar.day}/${cell.lunar.month} · ${cell.dayCanChiLabel}${cell.eventLabel ? ` · ${cell.eventLabel}` : ""} · ${DAY_QUALITY_LABELS[cell.quality]}`}
              className={cn(
                "flex min-h-14 min-w-0 flex-col rounded-lg border border-transparent px-0.5 py-1 text-left xl:min-h-16",
                isSelected
                  ? "bg-primary text-white"
                  : "hover:border-gold hover:bg-gold/10",
                !cell.inMonth && !isSelected && !cell.isToday && !cell.isMung1 && !cell.isRam && "calendar-outside",
                cell.isToday && !isSelected && "border-gold-dark bg-gold/25 ring-1 ring-gold/70 ring-inset",
                cell.isMung1 && !isSelected && !cell.isToday && "bg-gold/15",
                cell.isRam && !isSelected && !cell.isToday && "bg-primary/10",
              )}
            >
              <span className="sr-only">
                {calendarCellAriaLabel(
                  cell,
                  formatSolar(cell.solar),
                  cell.isToday ? ["hôm nay"] : [],
                )}
              </span>
              {/* Compact visual text; the sr-only description above is the
                  accessible name (avoids label/content-name mismatch). */}
              <span aria-hidden="true" className="contents">
              <span className="flex w-full items-start justify-between gap-0.5">
                <span
                  className={cn(
                    "text-sm leading-4 font-bold",
                    redNumber && !isSelected && "text-primary",
                    !redNumber && !cell.inMonth && !isSelected && "text-[#6b6257]",
                  )}
                >
                  {String(cell.solar.day).padStart(2, "0")}
                </span>
                {cell.quality !== "binh-thuong" ? (
                  <span
                    aria-hidden="true"
                    className={cn(
                      "mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full",
                      cell.quality === "hoang-dao"
                        ? isSelected ? "bg-[#f5d78e]" : "bg-jade"
                        : isSelected ? "bg-[#e8e2d6]" : "bg-[#6f6a61]",
                    )}
                  />
                ) : null}
              </span>
              <span
                className={cn(
                  "w-full text-right text-[10px] leading-3 font-semibold",
                  isSelected
                    ? "text-white/90"
                    : cell.isMung1 || cell.isRam
                      ? "text-primary"
                      : "text-muted",
                )}
              >
                {cell.isMung1 ? `1/${cell.lunar.month}` : cell.lunar.day}
              </span>
              <span
                className={cn(
                  "w-full text-center text-[8.5px] leading-3 xl:text-[9.5px]",
                  isSelected ? "text-white/85" : "text-muted",
                )}
              >
                <span className="block xl:inline">{cell.dayCanChiLabel.split(" ")[0]}</span>{" "}
                <span className="block xl:inline">{cell.dayCanChiLabel.split(" ")[1]}</span>
              </span>
              <span
                className={cn(
                  "mt-auto line-clamp-2 hidden w-full text-center text-[8.5px] leading-[10px] font-semibold break-words xl:block",
                  isSelected ? "text-ivory" : "text-primary",
                )}
              >
                {cell.eventFullLabel ?? "\u00a0"}
              </span>
              </span>
            </button>
          );
        })}
      </div>
    </Card>
  );
}

export function YearCalendar({
  initialYear,
  today: serverToday,
}: {
  initialYear: number;
  today: SolarDate;
}) {
  // Server `today` may be stale (ISR cache): switch to the real Vietnam
  // date after hydration and follow it while the user hasn't navigated.
  const today = useVietnamToday(serverToday);
  const [year, setYear] = useState(initialYear);
  const [selected, setSelected] = useState<SolarDate>(today);
  const [syncedToday, setSyncedToday] = useState<SolarDate>(today);
  if (!sameSolarDate(syncedToday, today)) {
    if (sameSolarDate(selected, syncedToday)) setSelected(today);
    if (year === syncedToday.year) setYear(today.year);
    setSyncedToday(today);
  }
  const [error, setError] = useState<string | null>(null);

  function changeYear(nextYear: number) {
    const parsed = yearParamSchema.safeParse(String(nextYear));
    if (!parsed.success) {
      setError("Lịch vạn niên tra cứu được từ năm 1900 đến 2100.");
      return;
    }
    setError(null);
    setYear(parsed.data);
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="mr-auto font-serif text-xl font-bold text-night">Lịch cả năm {year}</h3>
        <Button type="button" variant="secondary" onClick={() => changeYear(year - 1)}>
          ← Năm trước
        </Button>
        <Button
          type="button"
          variant="secondary"
          onClick={() => {
            changeYear(today.year);
            setSelected(today);
          }}
        >
          Năm nay
        </Button>
        <Button type="button" variant="secondary" onClick={() => changeYear(year + 1)}>
          Năm sau →
        </Button>
        <label className="sr-only" htmlFor="van-nien-year">Chọn năm</label>
        <Select
          id="van-nien-year"
          value={year}
          onChange={(e) => changeYear(Number(e.target.value))}
          className="w-auto"
        >
          {YEARS.map((y) => (
            <option key={y} value={y}>{y}</option>
          ))}
        </Select>
      </div>
      {error ? <p role="alert" className="text-sm text-primary">{error}</p> : null}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 12 }, (_, i) => i + 1).map((month) => (
          <MiniMonth
            key={`${year}-${month}`}
            month={month}
            year={year}
            today={today}
            selected={selected}
            onSelect={setSelected}
          />
        ))}
      </div>
      <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted" aria-label="Chú thích lịch vạn niên">
        <li className="flex items-center gap-1.5">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-jade" />
          Ngày hoàng đạo (tham khảo)
        </li>
        <li className="flex items-center gap-1.5">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#6f6a61]" />
          Ngày hắc đạo (tham khảo)
        </li>
        <li>
          Mỗi ô: ngày dương, ngày âm nhỏ, Can Chi ngày; tên lễ hiện ở màn
          hình rộng và trong chi tiết khi bấm chọn ngày.
        </li>
      </ul>
      <DayDetailCard detail={dayDetail(selected)} />
    </div>
  );
}
