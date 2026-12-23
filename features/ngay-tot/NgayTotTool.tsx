"use client";

import { useMemo, useState } from "react";
import type { GoodDayPurpose, SolarDate } from "@/lib/calendar/types";
import { PURPOSE_LABELS, upcomingGoodDays } from "@/lib/calendar/detail";
import { useVietnamToday } from "@/lib/calendar/use-vietnam-today";
import { formatLunar, formatSolar } from "@/lib/calendar/format";
import { goodDayPurposeSchema, goodDayRangeSchema } from "@/lib/validation/schemas";
import { Badge, Button, Card, Input, Select, StateBlock } from "@/components/ui/primitives";
import { birthYearInfo, chiClashes } from "@/lib/calendar/tuoi-xung";

const PURPOSES = Object.keys(PURPOSE_LABELS) as GoodDayPurpose[];
const RANGES = [30, 60, 90] as const;

export function NgayTotTool({ today: serverToday }: { today: SolarDate }) {
  // Server date during SSR/hydration (no mismatch), real Vietnam date after.
  const today = useVietnamToday(serverToday);
  const [purpose, setPurpose] = useState<GoodDayPurpose>("cuoi-hoi");
  const [range, setRange] = useState<(typeof RANGES)[number]>(60);
  const [sortByScore, setSortByScore] = useState(false);
  const [birthYear, setBirthYear] = useState("");
  const tuoi = birthYear.length === 4 ? birthYearInfo(Number(birthYear)) : null;

  const { results, removed } = useMemo(() => {
    const all = upcomingGoodDays(purpose, range, today);
    const days = tuoi ? all.filter((d) => !chiClashes(d.detail.dayCanChi.chiIndex, tuoi.chiIndex)) : all;
    return {
      results: sortByScore ? [...days].sort((a, b) => b.score - a.score) : days,
      removed: all.length - days.length,
    };
  }, [purpose, range, sortByScore, today, tuoi]);

  return (
    <div className="space-y-5">
      <Card className="p-5 sm:p-6">
        <div className="flex flex-wrap gap-2" aria-label="Mục đích xem ngày">
          {PURPOSES.map((item) => (
            <Button
              key={item}
              type="button"
              variant={purpose === item ? "primary" : "secondary"}
              onClick={() => {
                const parsed = goodDayPurposeSchema.safeParse(item);
                if (parsed.success) setPurpose(parsed.data);
              }}
            >
              {PURPOSE_LABELS[item]}
            </Button>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap items-end gap-4">
          <div>
            <label htmlFor="good-day-range" className="mb-1.5 block text-sm font-semibold">
              Khoảng thời gian
            </label>
            <Select
              id="good-day-range"
              value={range}
              onChange={(event) => {
                const parsed = goodDayRangeSchema.safeParse(Number(event.target.value));
                if (parsed.success) setRange(parsed.data);
              }}
              className="w-auto"
            >
              {RANGES.map((days) => (
                <option key={days} value={days}>{days} ngày tới</option>
              ))}
            </Select>
          </div>
          <div>
            <label htmlFor="good-day-birth" className="mb-1.5 block text-sm font-semibold">
              Năm sinh âm lịch (không bắt buộc)
            </label>
            <Input
              id="good-day-birth"
              inputMode="numeric"
              pattern="[0-9]*"
              maxLength={4}
              placeholder="VD: 1992"
              value={birthYear}
              onChange={(event) => setBirthYear(event.target.value.replace(/\D/g, "").slice(0, 4))}
              className="w-32"
            />
          </div>
          <label className="flex min-h-11 items-center gap-2 text-sm font-semibold">
            <input
              type="checkbox"
              checked={sortByScore}
              onChange={(event) => setSortByScore(event.target.checked)}
              className="h-5 w-5 accent-[#b4232c]"
            />
            Sắp xếp theo điểm cao nhất
          </label>
        </div>
        {tuoi ? (
          <p className="mt-3 rounded-xl border border-gold/60 bg-gold/10 px-3 py-2 text-sm font-semibold" aria-live="polite">
            Tuổi {tuoi.label}: đã bỏ {removed} ngày {tuoi.clashChi} (xung tuổi theo lục xung, tham khảo).
          </p>
        ) : birthYear.length === 4 ? (
          <p className="mt-3 text-sm font-semibold text-primary">Nhập năm sinh từ 1900 đến 2100.</p>
        ) : null}
        <p className="mt-3 text-sm text-muted">
          Chỉ hiển thị ngày hoàng đạo (theo 12 thần trực nhật) có điểm trực
          ngày từ 70 trở lên; điểm tính minh bạch theo lịch vạn niên. Thông
          tin tham khảo, không phải đảm bảo khoa học.
        </p>
      </Card>

      {results.length === 0 ? (
        <StateBlock
          kind="empty"
          title="Chưa có ngày đạt điểm trong khoảng này"
          description="Thử mở rộng khoảng thời gian lên 90 ngày hoặc chọn mục đích khác."
        />
      ) : (
        <div aria-live="polite">
          <p className="mb-3 text-sm font-semibold">
            {results.length} ngày tốt cho {PURPOSE_LABELS[purpose].toLowerCase()} trong {range} ngày tới{tuoi ? `, hợp tuổi ${tuoi.label}` : ""}
          </p>
          <ul className="grid gap-4 md:grid-cols-2">
            {results.map(({ detail, score, reasons }) => (
              <li key={formatSolar(detail.solar)}>
                <Card className="h-full p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-bold">
                        {detail.weekdayLabel}, {formatSolar(detail.solar)}
                      </p>
                      <p className="mt-1 text-sm text-muted">
                        Âm lịch {formatLunar(detail.lunar)} · ngày {detail.dayCanChi.label} · trực {detail.truc}
                      </p>
                    </div>
                    <Badge tone={score >= 90 ? "red" : "gold"}>{score} điểm</Badge>
                  </div>
                  <p className="mt-3 text-sm text-muted">{reasons.join(" · ")}</p>
                  <p className="mt-2 text-sm">
                    <span className="font-semibold">Giờ hoàng đạo:</span>{" "}
                    {detail.hoangDaoHours.map((h) => `${h.chi} (${h.range})`).join(" · ")}
                  </p>
                </Card>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
