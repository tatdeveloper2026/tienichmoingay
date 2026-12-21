"use client";

import { useMemo } from "react";
import type { SolarDate } from "@/lib/calendar/types";
import { napAmOf, yearCanChi } from "@/lib/calendar/canchi";
import { solarToLunar } from "@/lib/calendar/lunar";
import { useVietnamToday } from "@/lib/calendar/use-vietnam-today";
import { zodiacOf } from "@/lib/calendar/zodiac";
import { SectionHeading } from "@/components/layout/Sections";

export const AGE_TABLE_FIRST_YEAR = 1940;

export interface AgeRow {
  year: number;
  canChi: string;
  animal: string;
  napAm: string;
  /** Tuổi mụ trong năm âm lịch hiện tại. */
  tuoiMu: number;
  /** Tuổi dương sau sinh nhật năm nay (trước sinh nhật kém 1). */
  tuoiDuong: number;
}

/** Bảng tuổi theo năm sinh âm lịch, mới nhất trước, nhóm theo thập niên. */
export function ageTable(today: SolarDate): { lunarYear: number; decades: { decade: number; rows: AgeRow[] }[] } {
  const lunarYear = solarToLunar(today).year;
  const decades = new Map<number, AgeRow[]>();
  for (let year = lunarYear; year >= AGE_TABLE_FIRST_YEAR; year -= 1) {
    const canChi = yearCanChi(year);
    const row: AgeRow = {
      year,
      canChi: canChi.label,
      animal: zodiacOf(canChi.chiIndex).animal,
      napAm: napAmOf(canChi),
      tuoiMu: lunarYear - year + 1,
      tuoiDuong: today.year - year,
    };
    const decade = Math.floor(year / 10) * 10;
    decades.set(decade, [...(decades.get(decade) ?? []), row]);
  }
  return { lunarYear, decades: [...decades].map(([decade, rows]) => ({ decade, rows })) };
}

export function AgeTableSection({ serverToday }: { serverToday: SolarDate }) {
  const today = useVietnamToday(serverToday);
  const view = useMemo(() => ageTable(today), [today]);
  return (
    <section aria-labelledby="age-table" className="mt-12">
      <SectionHeading id="age-table" eyebrow="Tra nhanh">Bảng tuổi theo năm sinh</SectionHeading>
      <p className="mt-3 max-w-3xl leading-7 text-muted">
        Tuổi mụ tính theo năm âm lịch {view.lunarYear}; tuổi dương là số tuổi sau sinh nhật năm {today.year} (chưa tới
        sinh nhật thì bớt 1). Năm sinh trong bảng là năm âm lịch — sinh tháng 1, đầu tháng 2 dương lịch trước Tết thì
        xem dòng năm trước, hoặc nhập ngày sinh vào công cụ phía trên cho chắc.
      </p>
      <div className="mt-5 space-y-3">
        {view.decades.map(({ decade, rows }, index) => (
          <details
            key={decade}
            open={index === 0}
            className="rounded-2xl border border-line bg-paper px-5 py-4 shadow-[0_2px_6px_rgba(43,26,18,0.04)]"
          >
            <summary className="flex items-center justify-between gap-4 font-semibold">
              Sinh năm {decade}–{decade + 9}
              <span aria-hidden="true" className="text-gold">+</span>
            </summary>
            <div className="mt-3 overflow-x-auto rounded-xl border border-line bg-surface">
              <table className="w-full min-w-[300px] text-left text-sm">
                <thead>
                  <tr className="border-b border-line bg-ivory">
                    <th scope="col" className="px-3 py-2.5 font-bold">Năm sinh</th>
                    <th scope="col" className="px-3 py-2.5 font-bold">Tuổi mụ</th>
                    <th scope="col" className="px-3 py-2.5 font-bold">Tuổi dương</th>
                    <th scope="col" className="px-3 py-2.5 font-bold">Can Chi · Mệnh</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr key={row.year} className="border-b border-line/60 last:border-0">
                      <th scope="row" className="px-3 py-2.5 font-semibold">{row.year}</th>
                      <td className="px-3 py-2.5">{row.tuoiMu}</td>
                      <td className="px-3 py-2.5">{row.tuoiDuong}</td>
                      <td className="px-3 py-2.5">
                        <span className="block font-medium">
                          {row.canChi} <span className="font-normal text-muted">({row.animal})</span>
                        </span>
                        <span className="block text-muted">{row.napAm}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
