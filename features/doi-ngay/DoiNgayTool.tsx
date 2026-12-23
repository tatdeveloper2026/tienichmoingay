"use client";

import { ToolIcon } from "@/components/ui/ToolIcon";

import { useMemo, useState } from "react";
import type { SolarDate } from "@/lib/calendar/types";
import {
  sameSolarDate,
  useVietnamToday,
} from "@/lib/calendar/use-vietnam-today";
import { calendarService } from "@/lib/services/calendar-service";
import { dayDetail } from "@/lib/calendar/detail";
import { WEEKDAYS, formatLunarLong, formatSolar, toIsoDate } from "@/lib/calendar/format";
import {
  isoDateSchema,
  lunarDateInputSchema,
} from "@/lib/validation/schemas";
import {
  Button,
  Card,
  FieldError,
  Input,
  Label,
  Select,
  StateBlock,
} from "@/components/ui/primitives";
import { DayDetailCard } from "@/features/lunar-calendar/DayDetailCard";

type Mode = "am-sang-duong" | "duong-sang-am";

export function DoiNgayTool({ today: serverToday }: { today: SolarDate }) {
  // Server value may be stale (ISR cache, UTC server); corrected after
  // hydration.
  const today = useVietnamToday(serverToday);
  const [mode, setMode] = useState<Mode>("duong-sang-am");
  const serverLunar = useMemo(
    () => calendarService.solarToLunar(serverToday),
    [serverToday],
  );
  const [lunarDay, setLunarDay] = useState(serverLunar.day);
  const [lunarMonth, setLunarMonth] = useState(serverLunar.month);
  const [lunarYear, setLunarYear] = useState(serverLunar.year);
  const [lunarLeap, setLunarLeap] = useState(serverLunar.leap);
  const [solarInput, setSolarInput] = useState(toIsoDate(serverToday));
  const [result, setResult] = useState<SolarDate | null>(serverToday);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [syncedToday, setSyncedToday] = useState<SolarDate>(serverToday);
  if (!sameSolarDate(syncedToday, today)) {
    // Move the defaults to the real today while still untouched.
    const previousLunar = calendarService.solarToLunar(syncedToday);
    const todayLunar = calendarService.solarToLunar(today);
    setSyncedToday(today);
    if (
      lunarDay === previousLunar.day &&
      lunarMonth === previousLunar.month &&
      lunarYear === previousLunar.year &&
      lunarLeap === previousLunar.leap
    ) {
      setLunarDay(todayLunar.day);
      setLunarMonth(todayLunar.month);
      setLunarYear(todayLunar.year);
      setLunarLeap(todayLunar.leap);
    }
    if (solarInput === toIsoDate(syncedToday)) setSolarInput(toIsoDate(today));
    if (result && sameSolarDate(result, syncedToday)) setResult(today);
  }

  // Only look up the leap month once the year is a complete 4-digit year
  // in range — avoids "Năm 20 không có tháng nhuận" while typing.
  const lunarYearComplete =
    Number.isInteger(lunarYear) && lunarYear >= 1900 && lunarYear <= 2100;
  const leapMonth = lunarYearComplete
    ? calendarService.leapMonthOfYear(lunarYear)
    : null;

  function convert() {
    setCopied(false);
    if (mode === "am-sang-duong") {
      const parsed = lunarDateInputSchema.safeParse({
        day: lunarDay,
        month: lunarMonth,
        year: lunarYear,
        leap: lunarLeap,
      });
      if (!parsed.success) {
        setError(parsed.error.issues[0]?.message ?? "Ngày âm không hợp lệ");
        setResult(null);
        return;
      }
      const solar = calendarService.lunarToSolar(parsed.data);
      if (!solar) {
        setError(
          lunarLeap && leapMonth !== lunarMonth
            ? `Năm ${lunarYear} ${leapMonth ? `nhuận tháng ${leapMonth}` : "không có tháng nhuận"}, nên tháng ${lunarMonth} nhuận không tồn tại.`
            : `Ngày ${lunarDay}/${lunarMonth}/${lunarYear} âm lịch không tồn tại (tháng thiếu chỉ có 29 ngày).`,
        );
        setResult(null);
        return;
      }
      setError(null);
      setResult(solar);
    } else {
      const parsed = isoDateSchema.safeParse(solarInput);
      if (!parsed.success) {
        setError(parsed.error.issues[0]?.message ?? "Ngày dương không hợp lệ");
        setResult(null);
        return;
      }
      setError(null);
      setResult(parsed.data);
    }
  }

  function swapMode() {
    if (result) {
      const lunar = calendarService.solarToLunar(result);
      setLunarDay(lunar.day);
      setLunarMonth(lunar.month);
      setLunarYear(lunar.year);
      setLunarLeap(lunar.leap);
      setSolarInput(toIsoDate(result));
    }
    setMode((current) =>
      current === "am-sang-duong" ? "duong-sang-am" : "am-sang-duong",
    );
    setError(null);
  }

  function quickPreset(kind: "tet" | "ram" | "mung1") {
    const upcoming = calendarService.upcomingRamMung1(6);
    if (kind === "tet") {
      const tet = calendarService.nextTet(today);
      setResult(tet.date);
    } else {
      const target = upcoming.find((d) =>
        kind === "ram" ? d.lunar.day === 15 : d.lunar.day === 1,
      );
      if (target) setResult(target.solar);
    }
    setError(null);
  }

  async function copyResult() {
    if (!result) return;
    const detail = dayDetail(result);
    const text = `${formatSolar(result)} dương lịch = ${formatLunarLong(detail.lunar)}, năm ${detail.yearCanChi.label}, ngày ${detail.dayCanChi.label}.`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  const detail = result ? dayDetail(result) : null;

  return (
    <div className="space-y-5">
      <Card className="p-5 sm:p-6">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Chiều đổi ngày">
          <Button
            type="button"
            variant={mode === "duong-sang-am" ? "primary" : "secondary"}
            aria-pressed={mode === "duong-sang-am"}
            onClick={() => setMode("duong-sang-am")}
          >
            Dương → Âm
          </Button>
          <Button
            type="button"
            variant={mode === "am-sang-duong" ? "primary" : "secondary"}
            aria-pressed={mode === "am-sang-duong"}
            onClick={() => setMode("am-sang-duong")}
          >
            Âm → Dương
          </Button>
          <Button type="button" variant="ghost" onClick={swapMode}>
            <ToolIcon name="repeat" className="h-4 w-4" /> Hoán đổi
          </Button>
        </div>

        {mode === "am-sang-duong" ? (
          <div className="mt-5 grid gap-4 sm:grid-cols-4">
            <div>
              <Label htmlFor="lunar-day">Ngày âm</Label>
              <Select id="lunar-day" value={lunarDay} onChange={(e) => setLunarDay(Number(e.target.value))}>
                {Array.from({ length: 30 }, (_, i) => i + 1).map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </Select>
            </div>
            <div>
              <Label htmlFor="lunar-month">Tháng âm</Label>
              <Select id="lunar-month" value={lunarMonth} onChange={(e) => setLunarMonth(Number(e.target.value))}>
                {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
                  <option key={m} value={m}>Tháng {m}</option>
                ))}
              </Select>
            </div>
            <div>
              <Label htmlFor="lunar-year">Năm âm</Label>
              <Input
                id="lunar-year"
                type="number"
                min={1900}
                max={2100}
                value={lunarYear}
                onChange={(e) => setLunarYear(Number(e.target.value))}
              />
            </div>
            <div className="flex items-end pb-1">
              <label className="flex min-h-11 items-center gap-2 text-sm font-semibold">
                <input
                  type="checkbox"
                  checked={lunarLeap}
                  onChange={(e) => setLunarLeap(e.target.checked)}
                  className="h-5 w-5 accent-[#b4232c]"
                />
                Tháng nhuận
              </label>
            </div>
            <p className="text-sm text-muted sm:col-span-4">
              {!lunarYearComplete
                ? "Nhập năm âm lịch từ 1900 đến 2100."
                : leapMonth
                  ? `Năm ${lunarYear} nhuận tháng ${leapMonth}.`
                  : `Năm ${lunarYear} không có tháng nhuận.`}
            </p>
          </div>
        ) : (
          <div className="mt-5 max-w-xs">
            <Label htmlFor="solar-date">Ngày dương lịch</Label>
            <Input
              id="solar-date"
              type="date"
              min="1900-01-01"
              max="2100-12-31"
              value={solarInput}
              onChange={(e) => {
                // Convert as soon as a full date is picked: on iPhone the
                // native date wheel already is the "submit".
                setSolarInput(e.target.value);
                setCopied(false);
                const parsed = isoDateSchema.safeParse(e.target.value);
                if (parsed.success) {
                  setError(null);
                  setResult(parsed.data);
                }
              }}
            />
          </div>
        )}

        {detail ? (
          <p className="mt-4 rounded-2xl border border-gold/60 bg-gold/10 px-4 py-3 font-semibold text-night" aria-live="polite">
            {mode === "duong-sang-am"
              ? `${formatSolar(detail.solar)} dương lịch → ${formatLunarLong(detail.lunar)}, năm ${detail.yearCanChi.label}`
              : `${formatLunarLong(detail.lunar)} → ${formatSolar(detail.solar)} dương lịch (${WEEKDAYS[detail.weekday] ?? ""})`}
          </p>
        ) : null}

        <div className="mt-5 flex flex-wrap gap-2">
          <Button type="button" onClick={convert}>
            Đổi ngày
          </Button>
          <Button type="button" variant="secondary" onClick={() => quickPreset("tet")}>
            Tết sắp tới
          </Button>
          <Button type="button" variant="secondary" onClick={() => quickPreset("ram")}>
            Rằm sắp tới
          </Button>
          <Button type="button" variant="secondary" onClick={() => quickPreset("mung1")}>
            Mùng 1 sắp tới
          </Button>
          {result ? (
            <Button type="button" variant="ghost" onClick={copyResult}>
              {copied ? "Đã sao chép ✓" : "Sao chép kết quả"}
            </Button>
          ) : null}
        </div>
        <FieldError message={error ?? undefined} />
      </Card>

      {detail ? (
        <section aria-live="polite" aria-labelledby="doi-ngay-result">
          {/* Keeps heading order h1 → h2 → h3 (DayDetailCard uses h3). */}
          <h2 id="doi-ngay-result" className="sr-only">Kết quả đổi ngày</h2>
          <DayDetailCard detail={detail} />
        </section>
      ) : (
        <StateBlock
          kind="empty"
          title="Chưa có kết quả"
          description="Nhập ngày hợp lệ rồi bấm Đổi ngày để xem kết quả kèm Can Chi và giờ hoàng đạo."
        />
      )}
    </div>
  );
}
