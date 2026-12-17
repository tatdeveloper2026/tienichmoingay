"use client";

import Link from "next/link";
import { useMemo } from "react";
import type { SolarDate } from "@/lib/calendar/types";
import { holidayService } from "@/lib/services/holiday-service";
import { nextTet, upcomingRamMung1 } from "@/lib/calendar/detail";
import { diffDays } from "@/lib/calendar/lunar";
import { formatSolar } from "@/lib/calendar/format";
import { yearCanChi } from "@/lib/calendar/canchi";
import { ToolIcon } from "@/components/ui/ToolIcon";
import { MoonMark } from "@/components/layout/Sections";
import { useVietnamToday } from "@/lib/calendar/use-vietnam-today";

interface UpcomingItem {
  icon: string;
  label: string;
  dateLabel: string;
  daysUntil: number;
  href: string;
}

function daysLabel(daysUntil: number): string {
  if (daysUntil === 0) return "Hôm nay";
  if (daysUntil === 1) return "Ngày mai";
  return `Còn ${daysUntil} ngày`;
}

/** Pure: next rằm/mùng 1, next fixed holiday and Tết from `today`. */
export function upcomingItems(today: SolarDate): UpcomingItem[] {
  const [nextRamMung1] = upcomingRamMung1(today, 1);
  const nextHoliday = holidayService.nextHoliday(today);
  const tet = nextTet(today);

  const items: UpcomingItem[] = [];
  if (nextRamMung1) {
    items.push({
      icon: "moon",
      label:
        nextRamMung1.lunar.day === 15
          ? `Rằm tháng ${nextRamMung1.lunar.month} âm lịch`
          : `Mùng 1 tháng ${nextRamMung1.lunar.month} âm lịch`,
      dateLabel: `${nextRamMung1.weekdayLabel}, ${formatSolar(nextRamMung1.solar)}`,
      daysUntil: diffDays(today, nextRamMung1.solar),
      href: "/ngay-ram-mung-1",
    });
  }
  items.push({
    icon: "flag",
    label: nextHoliday.def.name,
    dateLabel: formatSolar(nextHoliday.solar),
    daysUntil: nextHoliday.daysUntil,
    href: "/lich-ngay-le-viet-nam",
  });
  items.push({
    icon: "hourglass",
    label: `Tết ${yearCanChi(tet.lunarYear).label}`,
    dateLabel: formatSolar(tet.date),
    daysUntil: diffDays(today, tet.date),
    href: "/dem-nguoc-tet",
  });
  return items;
}

/** "Sắp tới có gì" — shown on the homepage. Server date first, then
 * recomputed from the real Vietnam date (ISR pages can be stale). */
export function UpcomingStrip({ serverToday }: { serverToday: SolarDate }) {
  const today = useVietnamToday(serverToday);
  const items = useMemo(() => upcomingItems(today), [today]);

  return (
    <section aria-labelledby="sap-toi" className="band-vermilion double-frame-dark mt-10 rounded-[1.6rem] p-5 text-ivory sm:p-7">
      <p className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-gold uppercase">
        <MoonMark className="h-4 w-4" /> Mốc gần nhất
      </p>
      <h2 id="sap-toi" className="mt-1.5 text-2xl font-extrabold tracking-tight sm:text-[1.7rem]">
        Sắp tới có gì
      </h2>
      <ul className="mt-5 grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-3">
        {items.map((item) => (
          <li key={item.label} className="min-w-0">
            <Link
              href={item.href}
              className="flex h-full items-center gap-3 rounded-2xl border border-ivory/25 bg-ivory/10 px-4 py-4 transition hover:border-gold hover:bg-ivory/15 motion-reduce:transition-none"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold/25 text-gold">
                <ToolIcon name={item.icon} />
              </span>
              <span className="min-w-0">
                <span className="block truncate font-bold text-ivory">{item.label}</span>
                <span className="block text-sm text-ivory/85">
                  {item.dateLabel} · {daysLabel(item.daysUntil)}
                </span>
              </span>
              <span aria-hidden="true" className="ml-auto shrink-0 text-center">
                <span className="block font-serif text-3xl leading-none font-bold text-gold">{item.daysUntil}</span>
                <span className="mt-1 block text-[10px] font-bold tracking-widest text-ivory/75 uppercase">ngày</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
