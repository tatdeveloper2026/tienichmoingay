"use client";

import Link from "next/link";
import { useMemo } from "react";
import type { SolarDate } from "@/lib/calendar/types";
import { formatSolar } from "@/lib/calendar/format";
import { solarToLunar } from "@/lib/calendar/lunar";
import { yearCanChi } from "@/lib/calendar/canchi";
import { solarTermsOfYear } from "@/lib/calendar/solar-terms";
import { useVietnamToday } from "@/lib/calendar/use-vietnam-today";
import { SectionHeading } from "@/components/layout/Sections";
import { Card } from "@/components/ui/primitives";

/** 24 solar terms of the current year + link to the current lunar year.
 * Server date first, then the real Vietnam date (ISR may be stale). */
export function SolarTermsSection({ serverToday }: { serverToday: SolarDate }) {
  const today = useVietnamToday(serverToday);
  const terms = useMemo(() => solarTermsOfYear(today.year), [today.year]);
  const lunarYear = solarToLunar(today).year;
  return (
    <section aria-labelledby="solar-terms" className="mt-10">
      <SectionHeading id="solar-terms">24 tiết khí năm {today.year}</SectionHeading>
      <p className="mt-2 max-w-3xl leading-7 text-muted">
        Ngày bắt đầu mỗi tiết khí theo giờ Việt Nam, tính từ kinh độ biểu
        kiến của Mặt Trời.
      </p>
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {terms.map((term) => (
          <Card key={term.name} className="flex items-center justify-between px-5 py-3.5">
            <span className="font-semibold">{term.name}</span>
            <span className="text-sm text-muted">{formatSolar(term.date)}</span>
          </Card>
        ))}
      </div>
      <p className="mt-4 text-sm">
        <Link href={`/lich-am/${lunarYear}`} className="font-semibold text-primary">
          Xem lịch âm năm {lunarYear} ({yearCanChi(lunarYear).label}) →
        </Link>
      </p>
    </section>
  );
}
