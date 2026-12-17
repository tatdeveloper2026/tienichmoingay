"use client";

import { useMemo, useState } from "react";
import { formatLunarLong, formatSolar, toIsoDate } from "@/lib/calendar/format";
import { diffDays } from "@/lib/calendar/lunar";
import type { SolarDate } from "@/lib/calendar/types";
import { useVietnamToday } from "@/lib/calendar/use-vietnam-today";
import { birthDateSchema } from "@/lib/validation/schemas";
import {
  Button,
  Card,
  FieldError,
  Input,
  Label,
  StateBlock,
} from "@/components/ui/primitives";
import { ZodiacIcon } from "@/components/ui/ZodiacIcon";
import { zodiacOf } from "@/lib/calendar/zodiac";
import { ageService } from "./age";

export function TinhTuoiTool({ today: serverToday }: { today: SolarDate }) {
  // Server value may be stale (ISR/UTC); corrected after hydration.
  const today = useVietnamToday(serverToday);
  const [input, setInput] = useState("");
  const [submitted, setSubmitted] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const result = useMemo(() => {
    if (!submitted) return null;
    const parsed = birthDateSchema.safeParse(submitted);
    if (!parsed.success) return null;
    if (diffDays(parsed.data, today) < 0) return null;
    return ageService.calculate(parsed.data, today);
  }, [submitted, today]);

  function submit() {
    const parsed = birthDateSchema.safeParse(input);
    if (!parsed.success) {
      setError("Ngày sinh không hợp lệ. Hãy chọn ngày dương lịch từ 1900 đến nay.");
      setSubmitted(null);
      return;
    }
    if (diffDays(parsed.data, today) < 0) {
      setError("Ngày sinh không thể ở tương lai.");
      setSubmitted(null);
      return;
    }
    setError(null);
    setSubmitted(input);
  }

  return (
    <div className="space-y-6">
      <Card className="p-5 sm:p-6">
        <div className="grid items-end gap-4 sm:grid-cols-[1fr_auto]">
          <div>
            <Label htmlFor="birth-date">Ngày sinh (dương lịch)</Label>
            <Input
              id="birth-date"
              type="date"
              value={input}
              min="1900-01-01"
              max={toIsoDate(today)}
              onChange={(event) => setInput(event.target.value)}
            />
            <FieldError message={error ?? undefined} />
          </div>
          <Button type="button" onClick={submit}>
            Tính tuổi
          </Button>
        </div>
        <p className="mt-3 text-xs leading-5 text-muted">
          Ngày sinh chỉ tính ngay trên trình duyệt của bạn, không gửi đi và
          không lưu lại. Tuổi âm, Can Chi và mệnh tính theo năm âm lịch của
          ngày sinh (Asia/Ho_Chi_Minh, UTC+7).
        </p>
      </Card>

      {!result ? (
        <StateBlock
          kind="empty"
          title="Nhập ngày sinh để xem tuổi"
          description="Kết quả gồm tuổi dương chính xác, tuổi mụ, Can Chi năm sinh, mệnh nạp âm và sinh nhật sắp tới."
        />
      ) : (
        <section aria-labelledby="age-result" aria-live="polite">
          <h2 id="age-result" className="sr-only">Kết quả tính tuổi</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card className="p-5">
              <p className="text-sm text-muted">Tuổi dương</p>
              <p className="mt-1 text-3xl font-extrabold text-primary">{result.years} tuổi</p>
              <p className="mt-1 text-sm text-muted">
                {result.years} năm {result.months} tháng {result.days} ngày ·{" "}
                {result.totalDays.toLocaleString("vi-VN")} ngày
              </p>
            </Card>
            <Card className="p-5">
              <p className="text-sm text-muted">Tuổi mụ</p>
              <p className="mt-1 text-3xl font-extrabold text-primary">{result.tuoiMu} tuổi</p>
              <p className="mt-1 text-sm text-muted">
                Tính theo năm âm lịch, sinh ra đã tính 1 tuổi.
              </p>
            </Card>
            <Card className="p-5">
              <p className="text-sm text-muted">Can Chi năm sinh</p>
              <p className="mt-1 flex items-center gap-2 text-2xl font-extrabold">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <ZodiacIcon chi={result.birthYearCanChi.chiIndex} className="h-8 w-8" />
                </span>
                {result.birthYearCanChi.label}
              </p>
              <p className="mt-1 text-sm text-muted">
                Tuổi {zodiacOf(result.birthYearCanChi.chiIndex).animal} · Mệnh {result.napAm} (tham khảo)
              </p>
            </Card>
            <Card className="p-5">
              <p className="text-sm text-muted">Ngày sinh âm lịch</p>
              <p className="mt-1 text-lg font-bold">{formatLunarLong(result.lunarBirth)}</p>
              <p className="mt-1 text-sm text-muted">
                Dương lịch {formatSolar(result.birth)}
              </p>
            </Card>
          </div>
          <Card className="mt-4 p-5 sm:p-6">
            <h3 className="font-bold">Sinh nhật sắp tới</h3>
            <dl className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
              <div className="flex items-baseline justify-between gap-4 border-b border-line/70 pb-2">
                <dt className="text-muted">Sinh nhật dương lịch</dt>
                <dd className="text-right font-semibold">
                  {formatSolar(result.nextSolarBirthday)}
                  {result.daysToSolarBirthday === 0
                    ? " · hôm nay"
                    : ` · còn ${result.daysToSolarBirthday} ngày`}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-b border-line/70 pb-2">
                <dt className="text-muted">Sinh nhật âm lịch</dt>
                <dd className="text-right font-semibold">
                  {result.nextLunarBirthday
                    ? `${formatSolar(result.nextLunarBirthday)}${result.daysToLunarBirthday === 0 ? " · hôm nay" : ` · còn ${result.daysToLunarBirthday} ngày`}`
                    : "Không xác định"}
                </dd>
              </div>
            </dl>
          </Card>
        </section>
      )}
    </div>
  );
}
