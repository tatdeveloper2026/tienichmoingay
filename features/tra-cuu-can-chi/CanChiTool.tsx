"use client";

import { useMemo, useState } from "react";
import type { SolarDate } from "@/lib/calendar/types";
import {
  sameSolarDate,
  useVietnamHour,
  useVietnamToday,
} from "@/lib/calendar/use-vietnam-today";
import { calendarService } from "@/lib/services/calendar-service";
import { dayDetail } from "@/lib/calendar/detail";
import {
  CAN,
  CAN_ELEMENT,
  CHI,
  CHI_ELEMENT,
  canChiFromHoaGiapIndex,
  elementRelation,
  hourCanChi,
  hoaGiapIndex,
  napAmElement,
  napAmOf,
} from "@/lib/calendar/canchi";
import { formatSolar, toIsoDate } from "@/lib/calendar/format";
import { isoDateSchema, yearParamSchema } from "@/lib/validation/schemas";
import {
  Badge,
  Button,
  Card,
  FieldError,
  Input,
  Label,
  Select,
} from "@/components/ui/primitives";
import { cn } from "@/components/ui/primitives";
import { ZodiacIcon, ZodiacStrip } from "@/components/ui/ZodiacIcon";
import { zodiacOf } from "@/lib/calendar/zodiac";

export function CanChiTool({
  today: serverToday,
  currentHour: serverHour,
}: {
  today: SolarDate;
  currentHour: number;
}) {
  // Server values may be stale (ISR cache, UTC server): render them
  // first, then follow the real Vietnam date/hour after hydration.
  const today = useVietnamToday(serverToday);
  const currentHour = useVietnamHour(serverHour);
  const [dateInput, setDateInput] = useState(toIsoDate(serverToday));
  const [hour, setHour] = useState(serverHour);
  const [synced, setSynced] = useState({ today: serverToday, hour: serverHour });
  if (!sameSolarDate(synced.today, today) || synced.hour !== currentHour) {
    // Keep the inputs on "now" while the user has not changed them.
    setSynced({ today, hour: currentHour });
    if (dateInput === toIsoDate(synced.today)) setDateInput(toIsoDate(today));
    if (hour === synced.hour) setHour(currentHour);
  }
  const [birthYear, setBirthYear] = useState(1990);
  const [filter, setFilter] = useState("");
  const [selectedHoaGiap, setSelectedHoaGiap] = useState<number | null>(null);

  const parsedDate = isoDateSchema.safeParse(dateInput);
  const detail = parsedDate.success ? dayDetail(parsedDate.data) : null;
  const hourInfo = detail ? hourCanChi(detail.dayCanChi.canIndex, hour) : null;

  const parsedYear = yearParamSchema.safeParse(String(birthYear));
  const yearInfo = parsedYear.success
    ? calendarService.lunarYear(parsedYear.data)
    : null;
  const yearElement = yearInfo ? napAmElement(yearInfo.napAm) : "";
  const relation = yearElement ? elementRelation(yearElement) : null;

  const hoaGiap = useMemo(
    () =>
      Array.from({ length: 60 }, (_, index) => {
        const canChi = canChiFromHoaGiapIndex(index);
        return { index, canChi, napAm: napAmOf(canChi) };
      }),
    [],
  );
  const filteredHoaGiap = hoaGiap.filter((item) => {
    const q = filter.trim().toLowerCase();
    if (!q) return true;
    return `${item.canChi.label} ${item.napAm}`.toLowerCase().includes(q);
  });
  const todayInfo = useMemo(() => dayDetail(today), [today]);
  const currentYearIndex = hoaGiapIndex(todayInfo.yearCanChi);
  const currentYearChi = todayInfo.yearCanChi.chiIndex;
  return (
    <div className="space-y-5">
      <Card className="double-frame p-5 sm:p-6">
        <h3 className="font-serif text-lg font-bold text-night">12 con giáp theo địa chi</h3>
        <p className="mt-1 text-sm text-muted">
          Năm nay là năm {zodiacOf(currentYearChi).label}. Thứ tự cố định
          Tý → Hợi, lặp lại mỗi 12 năm.
        </p>
        <ZodiacStrip activeChiIndex={currentYearChi} className="mt-4" />
      </Card>

      <Card className="p-5 sm:p-6">
        <h3 className="font-bold">Tra Can Chi theo ngày và giờ</h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <div>
            <Label htmlFor="canchi-date">Ngày dương lịch</Label>
            <Input
              id="canchi-date"
              type="date"
              min="1900-01-01"
              max="2100-12-31"
              value={dateInput}
              onChange={(e) => setDateInput(e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="canchi-hour">Giờ</Label>
            <Select
              id="canchi-hour"
              value={hour}
              onChange={(e) => setHour(Number(e.target.value))}
            >
              {Array.from({ length: 24 }, (_, h) => (
                <option key={h} value={h}>{h}:00</option>
              ))}
            </Select>
          </div>
          <div className="flex items-end">
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                setDateInput(toIsoDate(today));
                setHour(currentHour);
              }}
            >
              Về hôm nay
            </Button>
          </div>
        </div>
        {!parsedDate.success ? (
          <FieldError message="Ngày không hợp lệ (1900–2100)." />
        ) : detail && hourInfo ? (
          <dl className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" aria-live="polite">
            {[
              ["Giờ", `${hourInfo.label}`],
              ["Ngày", `${detail.dayCanChi.label} · ${detail.napAm}`],
              ["Tháng", detail.monthCanChi.label],
              ["Năm", `${detail.yearCanChi.label} · ${calendarService.lunarYear(detail.lunar.year).napAm}`],
            ].map(([label, value]) => (
              <div key={label} className="rounded-xl bg-ivory px-4 py-3">
                <dt className="text-xs font-bold tracking-widest text-muted uppercase">{label}</dt>
                <dd className="mt-1 font-bold">{value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
      </Card>

      <Card className="p-5 sm:p-6">
        <h3 className="font-bold">Tra Can Chi theo năm sinh</h3>
        <div className="mt-4 max-w-xs">
          <Label htmlFor="birth-year">Năm âm lịch</Label>
          <Input
            id="birth-year"
            type="number"
            min={1900}
            max={2100}
            value={birthYear}
            onChange={(e) => setBirthYear(Number(e.target.value))}
          />
        </div>
        {!parsedYear.success ? (
          <FieldError message="Năm phải trong khoảng 1900–2100." />
        ) : yearInfo && relation ? (
          <div className="mt-4 space-y-2 text-sm leading-6" aria-live="polite">
            <p className="flex flex-wrap items-center gap-2">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <ZodiacIcon chi={yearInfo.canChi.chiIndex} className="h-9 w-9" />
              </span>
              <span>
              Năm <strong>{yearInfo.year} {yearInfo.canChi.label} ({zodiacOf(yearInfo.canChi.chiIndex).animal})</strong> · mệnh{" "}
              <strong>{yearInfo.napAm}</strong> ({yearElement}) · Tết{" "}
              {formatSolar(yearInfo.tet)}
              {yearInfo.leapMonth ? ` · nhuận tháng ${yearInfo.leapMonth}` : " · không nhuận"}
              {" "}· {yearInfo.totalDays} ngày.
              </span>
            </p>
            <p className="text-muted">
              Ngũ hành tham khảo: {yearElement} sinh {relation.sinh}, khắc{" "}
              {relation.khac}, được {relation.duocSinh} sinh. Lưu ý Can Chi năm
              đổi vào mùng 1 Tết, không phải 1/1 dương lịch.
            </p>
          </div>
        ) : null}
      </Card>

      <Card className="p-5 sm:p-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h3 className="font-bold">Bảng 60 hoa giáp</h3>
          <div className="w-full max-w-xs">
            <Label htmlFor="hoagiap-filter">Lọc theo Can Chi hoặc nạp âm</Label>
            <Input
              id="hoagiap-filter"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder="Ví dụ: Bính Ngọ, Thiên Hà"
            />
          </div>
        </div>
        {filteredHoaGiap.length === 0 ? (
          <p className="mt-4 text-sm text-muted">Không có tổ hợp nào khớp bộ lọc.</p>
        ) : (
          <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
            {filteredHoaGiap.map((item) => (
              <li key={item.index}>
                <button
                  type="button"
                  onClick={() => setSelectedHoaGiap(item.index)}
                  aria-pressed={selectedHoaGiap === item.index}
                  className={cn(
                    "w-full rounded-xl border px-3 py-2.5 text-left transition-colors",
                    selectedHoaGiap === item.index
                      ? "border-primary bg-primary text-white"
                      : "border-line bg-surface hover:border-gold",
                  )}
                >
                  <span className="flex items-center justify-between gap-2 text-sm font-bold">
                    <span className="inline-flex items-center gap-1.5">
                      <ZodiacIcon chi={item.canChi.chiIndex} className="h-6 w-6 shrink-0" />
                      {item.index + 1}. {item.canChi.label}
                    </span>
                    {item.index === currentYearIndex ? (
                      <Badge tone={selectedHoaGiap === item.index ? "neutral" : "red"}>
                        Năm nay
                      </Badge>
                    ) : null}
                  </span>
                  <span className={cn("mt-0.5 block text-xs", selectedHoaGiap === item.index ? "text-white/85" : "text-muted")}>
                    {item.napAm}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
        {selectedHoaGiap !== null ? (
          <p className="mt-4 text-sm" aria-live="polite">
            {(() => {
              const canChi = canChiFromHoaGiapIndex(selectedHoaGiap);
              return (
                <>
                  <strong>{canChi.label}</strong> — thiên can {canChi.can} (
                  {CAN_ELEMENT[canChi.canIndex]}), địa chi {canChi.chi} (
                  {CHI_ELEMENT[canChi.chiIndex]}), nạp âm {napAmOf(canChi)}.
                  Chu kỳ lặp lại sau 60 năm.
                </>
              );
            })()}
          </p>
        ) : null}
        <div className="mt-6 grid gap-4 text-sm sm:grid-cols-2">
          <p>
            <strong>10 thiên can:</strong>{" "}
            {CAN.map((can, i) => `${can} (${CAN_ELEMENT[i]})`).join(" · ")}
          </p>
          <p>
            <strong>12 địa chi:</strong>{" "}
            {CHI.map((chi, i) => `${chi} (${CHI_ELEMENT[i]})`).join(" · ")}
          </p>
        </div>
      </Card>
    </div>
  );
}
