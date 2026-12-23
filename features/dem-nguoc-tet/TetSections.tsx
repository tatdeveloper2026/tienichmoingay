"use client";

import { useMemo } from "react";
import type { SolarDate } from "@/lib/calendar/types";
import { formatSolar } from "@/lib/calendar/format";
import { tetView } from "@/lib/calendar/today-views";
import { useVietnamToday } from "@/lib/calendar/use-vietnam-today";
import { SectionHeading } from "@/components/layout/Sections";
import { Card } from "@/components/ui/primitives";

/**
 * Milestones + 6-year Tết table for the upcoming Tết. Server date first,
 * then recomputed from the real Vietnam date (ISR pages can be stale,
 * e.g. right after Tết the next one must be shown).
 */
export function TetMilestonesSection({ serverToday }: { serverToday: SolarDate }) {
  const today = useVietnamToday(serverToday);
  const view = useMemo(() => tetView(today), [today]);
  return (
    <section aria-labelledby="tet-milestones" className="mt-10">
      <SectionHeading id="tet-milestones">Mốc chuẩn bị Tết {view.lunarYear}</SectionHeading>
      <dl className="mt-5 grid gap-3 sm:grid-cols-3">
        <Card className="p-5">
          <dt className="text-sm text-muted">Còn mấy chủ nhật nữa là Tết?</dt>
          <dd className="mt-1 font-semibold">
            Còn {view.sundaysLeft} chủ nhật (khoảng {Math.floor(view.daysLeft / 7)} tuần {view.daysLeft % 7} ngày)
          </dd>
        </Card>
        <Card className="p-5">
          <dt className="text-sm text-muted">Tết {view.lunarYear} có 30 Tết không?</dt>
          <dd className="mt-1 font-semibold">
            {view.giaoThuaLunarDay === 30
              ? "Có. Tháng Chạp đủ 30 ngày, giao thừa là đêm 30 Tết."
              : "Không. Tháng Chạp thiếu, chỉ có 29 Tết; giao thừa là đêm 29."}
          </dd>
        </Card>
        <Card className="p-5">
          <dt className="text-sm text-muted">Mùng 1 Tết {view.lunarYear} ({view.canChi})</dt>
          <dd className="mt-1 font-semibold">{formatSolar(view.tet)}</dd>
        </Card>
      </dl>
      <ul className="mt-5 grid gap-4 sm:grid-cols-2">
        {view.milestones.map((milestone) => (
          <li key={milestone.label}>
            <Card className="flex h-full items-center justify-between gap-4 p-5">
              <span className="font-semibold">{milestone.label}</span>
              <span className="shrink-0 text-sm text-muted">{formatSolar(milestone.date)}</span>
            </Card>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function TetYearsSection({ serverToday }: { serverToday: SolarDate }) {
  const today = useVietnamToday(serverToday);
  const view = useMemo(() => tetView(today), [today]);
  return (
    <section aria-labelledby="tet-years" className="mt-12">
      <SectionHeading id="tet-years">Lịch Tết 6 năm sắp tới</SectionHeading>
      <div className="mt-5 overflow-x-auto rounded-2xl border border-line bg-surface">
        <table className="w-full min-w-[480px] text-left text-sm">
          <thead>
            <tr className="border-b border-line bg-ivory">
              <th scope="col" className="px-4 py-3 font-bold">Năm âm lịch</th>
              <th scope="col" className="px-4 py-3 font-bold">Can Chi</th>
              <th scope="col" className="px-4 py-3 font-bold">Mùng 1 Tết (dương lịch)</th>
            </tr>
          </thead>
          <tbody>
            {view.upcomingTets.map((item) => (
              <tr key={item.year} className="border-b border-line/60 last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold">{item.year}</th>
                <td className="px-4 py-3">{item.canChi}</td>
                <td className="px-4 py-3">{formatSolar(item.date)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
