"use client";

import { useMemo, useState } from "react";
import { formatLunar, formatSolar } from "@/lib/calendar/format";
import type { SolarDate } from "@/lib/calendar/types";
import { useVietnamToday } from "@/lib/calendar/use-vietnam-today";
import { anniversaryDateSchema } from "@/lib/validation/schemas";
import {
  Badge,
  Button,
  Card,
  FieldError,
  Input,
  Label,
  StateBlock,
} from "@/components/ui/primitives";
import { anniversaryService } from "./anniversary";

export function DemNgayKyNiemTool({ today: serverToday }: { today: SolarDate }) {
  // Server value may be stale (ISR/UTC); corrected after hydration.
  const today = useVietnamToday(serverToday);
  const [input, setInput] = useState("");
  const [submitted, setSubmitted] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const result = useMemo(() => {
    if (!submitted) return null;
    const parsed = anniversaryDateSchema.safeParse(submitted);
    if (!parsed.success) return null;
    return anniversaryService.calculate(parsed.data, today);
  }, [submitted, today]);

  function submit() {
    const parsed = anniversaryDateSchema.safeParse(input);
    if (!parsed.success) {
      setError("Ngày kỷ niệm không hợp lệ. Hãy chọn ngày dương lịch từ 1900 đến 2100.");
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
            <Label htmlFor="anniversary-date">Ngày bắt đầu / ngày kỷ niệm (dương lịch)</Label>
            <Input
              id="anniversary-date"
              type="date"
              value={input}
              min="1900-01-01"
              max="2100-12-31"
              onChange={(event) => setInput(event.target.value)}
            />
            <FieldError message={error ?? undefined} />
          </div>
          <Button type="button" onClick={submit}>
            Đếm ngày
          </Button>
        </div>
        <p className="mt-3 text-xs leading-5 text-muted">
          Ngày bạn nhập chỉ tính ngay trên trình duyệt, không gửi đi và không
          lưu lại. Hôm nay tính theo múi giờ Asia/Ho_Chi_Minh.
        </p>
      </Card>

      {!result ? (
        <StateBlock
          kind="empty"
          title="Nhập ngày kỷ niệm để đếm"
          description="Kết quả gồm số ngày đã qua, các mốc 100/365/1000 ngày và ngày kỷ niệm năm tới."
        />
      ) : (
        <section aria-labelledby="anniversary-result" aria-live="polite">
          <h2 id="anniversary-result" className="sr-only">Kết quả đếm ngày kỷ niệm</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card className="p-5">
              <p className="text-sm text-muted">
                {result.elapsedDays >= 0 ? "Đã qua" : "Còn lại"}
              </p>
              <p className="mt-1 text-3xl font-extrabold text-primary">
                {Math.abs(result.elapsedDays).toLocaleString("vi-VN")} ngày
              </p>
              <p className="mt-1 text-sm text-muted">
                Từ {formatSolar(result.start)} (âm lịch {formatLunar(result.startLunar)})
              </p>
            </Card>
            <Card className="p-5">
              <p className="text-sm text-muted">Tính cả ngày đầu</p>
              <p className="mt-1 text-3xl font-extrabold text-primary">
                {result.inclusiveDays.toLocaleString("vi-VN")} ngày
              </p>
              <p className="mt-1 text-sm text-muted">
                Cách đếm ngày đầu tiên là ngày 1.
              </p>
            </Card>
            <Card className="p-5">
              <p className="text-sm text-muted">Thời gian đã qua</p>
              <p className="mt-1 text-2xl font-extrabold">
                {result.years} năm {result.months} tháng {result.days} ngày
              </p>
              <p className="mt-1 text-sm text-muted">Tính đến hôm nay {formatSolar(today)}.</p>
            </Card>
            <Card className="p-5">
              <p className="text-sm text-muted">
                Kỷ niệm {result.nextAnniversaryNumber} năm tới
              </p>
              <p className="mt-1 text-2xl font-extrabold">{formatSolar(result.nextAnniversary)}</p>
              <p className="mt-1 text-sm text-muted">
                {result.daysToNextAnniversary === 0
                  ? "Hôm nay là ngày kỷ niệm"
                  : `Còn ${result.daysToNextAnniversary} ngày`}
              </p>
            </Card>
          </div>

          <Card className="mt-4 p-5 sm:p-6">
            <h3 className="font-bold">Các mốc ngày đáng nhớ</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {result.milestones.map((milestone) => (
                <li
                  key={milestone.days}
                  className="rounded-xl border border-line bg-ivory/60 px-4 py-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-bold">{milestone.days.toLocaleString("vi-VN")} ngày</p>
                    <Badge tone={milestone.passed ? "neutral" : "red"}>
                      {milestone.passed
                        ? "Đã qua"
                        : milestone.daysUntil === 0
                          ? "Hôm nay"
                          : `Còn ${milestone.daysUntil} ngày`}
                    </Badge>
                  </div>
                  <p className="mt-1 text-sm text-muted">
                    {formatSolar(milestone.date)} · âm lịch {formatLunar(milestone.lunar)}
                  </p>
                </li>
              ))}
            </ul>
            {result.nextMilestone ? (
              <p className="mt-4 text-sm">
                Mốc tiếp theo:{" "}
                <strong>{result.nextMilestone.days.toLocaleString("vi-VN")} ngày</strong>{" "}
                vào {formatSolar(result.nextMilestone.date)}.
              </p>
            ) : null}
          </Card>
        </section>
      )}
    </div>
  );
}
