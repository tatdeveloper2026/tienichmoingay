"use client";

import Link from "next/link";
import { useMemo } from "react";
import type { SolarDate } from "@/lib/calendar/types";
import { formatLunar, formatSolar } from "@/lib/calendar/format";
import { lichAmTodayView } from "@/lib/calendar/today-views";
import { useVietnamToday } from "@/lib/calendar/use-vietnam-today";
import { SectionHeading } from "@/components/layout/Sections";
import { Badge, Card } from "@/components/ui/primitives";

/**
 * /lich-am sections that depend on "today": lunar months of the current
 * solar month (with the "đang diễn ra" badge) and the next Rằm/mùng 1.
 * Server date first, then the real Vietnam date after hydration.
 */
export function LichAmTodaySections({ serverToday }: { serverToday: SolarDate }) {
  const today = useVietnamToday(serverToday);
  const { detail, months, currentIndex, upcoming } = useMemo(() => lichAmTodayView(today), [today]);

  return (
    <>
      <section aria-labelledby="lich-am-months" className="mt-10">
        <SectionHeading id="lich-am-months">
          Tháng âm lịch trong tháng {today.month}/{today.year}
        </SectionHeading>
        <p className="mt-2 max-w-3xl leading-7 text-muted">
          Tờ lịch dương tháng {today.month} chứa {months.length} tháng âm. Hôm nay là
          ngày {formatLunar(detail.lunar)} âm lịch.
        </p>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2">
          {months.map((m, index) => (
            <li key={formatSolar(m.firstSolar)}>
              <Card className="h-full p-5">
                <p className="font-bold">
                  Tháng {m.month}
                  {m.leap ? " nhuận" : ""} âm lịch{" "}
                  {index === currentIndex ? <Badge tone="gold">đang diễn ra</Badge> : null}
                </p>
                <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
                  <dt className="text-muted">Mùng 1</dt>
                  <dd>{formatSolar(m.firstSolar)}</dd>
                  <dt className="text-muted">Rằm (15)</dt>
                  <dd>{formatSolar(m.fullMoonSolar)}</dd>
                  <dt className="text-muted">Ngày cuối</dt>
                  <dd>
                    {formatSolar(m.lastSolar)} ({m.days === 30 ? "tháng đủ, 30 ngày" : "tháng thiếu, 29 ngày"})
                  </dd>
                </dl>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="lich-am-upcoming" className="mt-10">
        <SectionHeading id="lich-am-upcoming">Rằm và mùng 1 sắp tới</SectionHeading>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {upcoming.map((item) => (
            <li key={formatSolar(item.solar)}>
              <Card className="h-full p-5">
                <p className="font-bold">
                  {item.lunar.day === 15 ? "Rằm" : "Mùng 1"} tháng {item.lunar.month}
                  {item.lunar.leap ? " nhuận" : ""}
                </p>
                <p className="mt-1 text-sm text-muted">
                  {item.weekdayLabel}, {formatSolar(item.solar)}
                </p>
              </Card>
            </li>
          ))}
        </ul>
        <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <Link href="/ngay-ram-mung-1" className="font-semibold text-primary">
            Xem đủ 12 mốc Rằm — mùng 1 →
          </Link>
          <Link href={`/lich-am/${detail.lunar.year}`} className="font-semibold text-primary">
            Bảng tháng âm cả năm {detail.lunar.year} →
          </Link>
          <Link href="/" className="font-semibold text-primary">
            Lịch âm hôm nay →
          </Link>
        </p>
      </section>
    </>
  );
}
