"use client";

import { useMemo } from "react";
import type { SolarDate } from "@/lib/calendar/types";
import { upcomingRamMung1 } from "@/lib/calendar/detail";
import { diffDays } from "@/lib/calendar/lunar";
import { formatLunar, formatSolar } from "@/lib/calendar/format";
import { useVietnamToday } from "@/lib/calendar/use-vietnam-today";
import { Badge, Card } from "@/components/ui/primitives";

function daysLabel(days: number): string {
  if (days === 0) return "hôm nay";
  if (days === 1) return "ngày mai";
  return `còn ${days} ngày`;
}

/** Next 12 rằm/mùng 1 from the real Vietnam date (server date first). */
export function RamMung1List({ serverToday }: { serverToday: SolarDate }) {
  const today = useVietnamToday(serverToday);
  const milestones = useMemo(() => upcomingRamMung1(today, 12), [today]);
  return (
    <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {milestones.map((item) => (
        <li key={formatSolar(item.solar)}>
          <Card className="h-full p-5">
            <div className="flex items-start justify-between gap-3">
              <p className="font-bold">{item.lunar.day === 15 ? "Rằm" : "Mùng 1"} tháng {item.lunar.month}{item.lunar.leap ? " nhuận" : ""}</p>
              <Badge tone={item.lunar.day === 15 ? "red" : "gold"}>{daysLabel(diffDays(today, item.solar))}</Badge>
            </div>
            <p className="mt-2 text-sm leading-6 text-muted">{item.weekdayLabel}, {formatSolar(item.solar)} dương lịch · âm lịch {formatLunar(item.lunar)} · ngày {item.dayCanChi.label} · giờ hoàng đạo {item.hoangDaoHours.map((h) => h.chi).join(", ")}</p>
          </Card>
        </li>
      ))}
    </ul>
  );
}
