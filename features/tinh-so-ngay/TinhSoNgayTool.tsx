"use client";

import { ToolIcon } from "@/components/ui/ToolIcon";

import { useMemo, useState } from "react";
import type { SolarDate } from "@/lib/calendar/types";
import { addDays, diffDays, weekdayOf } from "@/lib/calendar/lunar";
import { calendarService } from "@/lib/services/calendar-service";
import { dayDetail } from "@/lib/calendar/detail";
import { formatLunar, formatSolar, toIsoDate } from "@/lib/calendar/format";
import { dayOffsetSchema, isoDateSchema } from "@/lib/validation/schemas";
import {
  Button,
  Card,
  FieldError,
  Input,
  Label,
  StateBlock,
} from "@/components/ui/primitives";
import { sameSolarDate, useVietnamToday } from "@/lib/calendar/use-vietnam-today";

function workdaysBetween(from: SolarDate, to: SolarDate, inclusive: boolean): number {
  const total = diffDays(from, to);
  const step = total >= 0 ? 1 : -1;
  let count = 0;
  const limit = Math.abs(total) + (inclusive ? 1 : 0);
  for (let i = 0; i < limit; i += 1) {
    const weekday = weekdayOf(addDays(from, i * step));
    if (weekday >= 1 && weekday <= 5) count += 1;
  }
  return count;
}

export function TinhSoNgayTool({ today: serverToday }: { today: SolarDate }) {
  // Server `today` may be stale (ISR cache): use the real Vietnam date
  // after hydration and move untouched default inputs along with it.
  const today = useVietnamToday(serverToday);
  const tet = useMemo(() => calendarService.nextTet(today), [today]);
  const [fromInput, setFromInput] = useState(toIsoDate(today));
  const [toInput, setToInput] = useState(toIsoDate(tet.date));
  const [synced, setSynced] = useState({ today, tet: tet.date });
  if (!sameSolarDate(synced.today, today)) {
    if (fromInput === toIsoDate(synced.today)) setFromInput(toIsoDate(today));
    if (toInput === toIsoDate(synced.tet)) setToInput(toIsoDate(tet.date));
    setSynced({ today, tet: tet.date });
  }
  const [inclusive, setInclusive] = useState(false);
  const [offset, setOffset] = useState(30);
  const [error, setError] = useState<string | null>(null);

  const parsed = useMemo(() => {
    const from = isoDateSchema.safeParse(fromInput);
    const to = isoDateSchema.safeParse(toInput);
    if (!from.success || !to.success) return null;
    return { from: from.data, to: to.data };
  }, [fromInput, toInput]);

  const result = useMemo(() => {
    if (!parsed) return null;
    const raw = diffDays(parsed.from, parsed.to);
    const days = Math.abs(raw) + (inclusive ? 1 : 0);
    const offsetParsed = dayOffsetSchema.safeParse(offset);
    return {
      days,
      weeks: Math.floor(days / 7),
      weekRemainder: days % 7,
      months: Math.floor(days / 30.44),
      workdays: workdaysBetween(parsed.from, parsed.to, inclusive),
      fromDetail: dayDetail(parsed.from),
      toDetail: dayDetail(parsed.to),
      offsetDate: offsetParsed.success ? addDays(parsed.from, offset) : null,
    };
  }, [parsed, inclusive, offset]);

  function validateInputs() {
    const from = isoDateSchema.safeParse(fromInput);
    const to = isoDateSchema.safeParse(toInput);
    if (!from.success) setError("Ngày bắt đầu không hợp lệ (1900–2100).");
    else if (!to.success) setError("Ngày kết thúc không hợp lệ (1900–2100).");
    else setError(null);
  }

  return (
    <div className="space-y-5">
      <Card className="p-5 sm:p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="from-date">Từ ngày</Label>
            <Input
              id="from-date"
              type="date"
              min="1900-01-01"
              max="2100-12-31"
              value={fromInput}
              onChange={(e) => setFromInput(e.target.value)}
              onBlur={validateInputs}
            />
          </div>
          <div>
            <Label htmlFor="to-date">Đến ngày</Label>
            <Input
              id="to-date"
              type="date"
              min="1900-01-01"
              max="2100-12-31"
              value={toInput}
              onChange={(e) => setToInput(e.target.value)}
              onBlur={validateInputs}
            />
          </div>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <label className="flex min-h-11 items-center gap-2 text-sm font-semibold">
            <input
              type="checkbox"
              checked={inclusive}
              onChange={(e) => setInclusive(e.target.checked)}
              className="h-5 w-5 accent-[#b4232c]"
            />
            Tính cả hai đầu mốc
          </label>
          <Button
            type="button"
            variant="secondary"
            onClick={() => {
              setFromInput(toInput);
              setToInput(fromInput);
            }}
          >
            <ToolIcon name="repeat" className="h-4 w-4" /> Hoán đổi
          </Button>
          <Button
            type="button"
            variant="secondary"
            onClick={() => {
              setFromInput(toIsoDate(today));
              setToInput(toIsoDate(tet.date));
            }}
          >
            Hôm nay → Tết
          </Button>
        </div>
        <FieldError message={error ?? undefined} />

        <div className="mt-6 border-t border-line pt-5">
          <Label htmlFor="day-offset">Cộng / trừ ngày từ mốc bắt đầu</Label>
          <div className="flex max-w-md items-center gap-3">
            <Input
              id="day-offset"
              type="number"
              min={-36500}
              max={36500}
              value={offset}
              onChange={(e) => setOffset(Number(e.target.value))}
            />
            <span className="shrink-0 text-sm text-muted">ngày</span>
          </div>
          {result?.offsetDate ? (
            <p className="mt-2 text-sm">
              Kết quả:{" "}
              <strong>{formatSolar(result.offsetDate)}</strong> dương lịch ·{" "}
              {formatLunar(calendarService.solarToLunar(result.offsetDate))} âm lịch
            </p>
          ) : (
            <FieldError message="Số ngày cộng/trừ phải trong khoảng −36.500 đến 36.500." />
          )}
        </div>
      </Card>

      {result ? (
        <Card className="p-5 sm:p-6" >
          <div aria-live="polite">
            <p className="text-center">
              <span className="font-serif text-6xl font-bold text-primary">
                {result.days}
              </span>
              <span className="ml-2 text-lg font-semibold">ngày</span>
            </p>
            <p className="mt-2 text-center text-sm text-muted">
              ≈ {result.weeks} tuần {result.weekRemainder} ngày · khoảng{" "}
              {result.months} tháng · {result.workdays} ngày làm việc
              (thứ hai–thứ sáu, chưa trừ lễ)
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {[result.fromDetail, result.toDetail].map((detail, index) => (
                <div key={index} className="rounded-xl bg-ivory px-4 py-3 text-sm leading-6">
                  <p className="font-bold">
                    {index === 0 ? "Mốc bắt đầu" : "Mốc kết thúc"}:{" "}
                    {detail.weekdayLabel}, {formatSolar(detail.solar)}
                  </p>
                  <p className="text-muted">
                    Âm lịch {formatLunar(detail.lunar)} · năm {detail.yearCanChi.label} ·
                    ngày {detail.dayCanChi.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Card>
      ) : (
        <StateBlock
          kind="error"
          title="Ngày nhập chưa hợp lệ"
          description="Chọn hai ngày dương lịch trong khoảng 1900–2100 để tính số ngày."
        />
      )}
    </div>
  );
}
