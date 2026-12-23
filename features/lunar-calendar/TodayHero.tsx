"use client";

import Link from "next/link";
import { useMemo } from "react";
import type { DayDetail } from "@/lib/calendar/types";
import { formatSolarLong } from "@/lib/calendar/format";
import { dayDetail, scoreDay } from "@/lib/calendar/detail";
import { Badge, Card, buttonLinkClass } from "@/components/ui/primitives";
import { ToolIcon } from "@/components/ui/ToolIcon";
import { MoonPhase } from "./MoonPhase";
import { ZodiacIcon } from "@/components/ui/ZodiacIcon";
import { zodiacOf } from "@/lib/calendar/zodiac";
import { thanLabel } from "@/lib/calendar/than";
import { ShareTodayButton } from "./ShareTodayButton";
import { sameSolarDate, useVietnamToday } from "@/lib/calendar/use-vietnam-today";

/** Trực-based "việc chung" rating (separate from hoàng đạo / hắc đạo). */
export function dayQuality(detail: DayDetail): { label: string; className: string } {
  const { score } = scoreDay(detail, "viec-chung");
  const truc = `Trực ${detail.truc}`;
  if (score >= 80)
    return {
      label: `${truc}: tốt · ${score}/100 (tham khảo)`,
      className: "border-emerald-700/40 bg-emerald-50 text-emerald-900",
    };
  if (score >= 60)
    return {
      label: `${truc}: khá · ${score}/100 (tham khảo)`,
      className: "border-gold/60 bg-gold/15 text-[#6f551f]",
    };
  if (score >= 45)
    return {
      label: `${truc}: trung bình · ${score}/100 (tham khảo)`,
      className: "border-line bg-ivory text-ink",
    };
  return {
    label: `${truc}: nên tránh việc lớn · ${score}/100 (tham khảo)`,
    className: "border-primary/40 bg-primary/5 text-primary",
  };
}

/**
 * Compact "today" block. `variant="home"` points people at exploring
 * tools; `variant="lich-am"` points at the month calendar below.
 *
 * Renders the server-computed day first (SEO HTML, no hydration
 * mismatch), then recomputes for the real Vietnam date on the client —
 * ISR may serve a page rendered on the previous day.
 */
export function TodayHero({
  detail: serverDetail,
  variant = "lich-am",
}: {
  detail: DayDetail;
  variant?: "home" | "lich-am";
}) {
  const today = useVietnamToday(serverDetail.solar);
  const detail = useMemo(
    () => (sameSolarDate(today, serverDetail.solar) ? serverDetail : dayDetail(today)),
    [today, serverDetail],
  );
  const quality = dayQuality(detail);
  const lunarDayLabel =
    detail.lunar.day === 1
      ? "Mùng 1"
      : detail.lunar.day === 15
        ? "Rằm (15)"
        : `Ngày ${detail.lunar.day}`;
  return (
    <div>
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="double-frame pattern-band relative overflow-hidden p-5 pt-7 sm:p-6 sm:pt-8">
          <div aria-hidden="true" className="calendar-perforation absolute inset-x-4 top-1.5 h-2.5 opacity-80" />
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-primary" />
          <p className="text-xs font-bold tracking-[0.18em] text-[#6f551f] uppercase">
            Dương lịch
          </p>
          <div className="mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <p className="font-serif text-7xl leading-none font-bold text-primary sm:text-8xl">
              {detail.solar.day}
            </p>
            <p className="text-lg font-bold text-night">
              {formatSolarLong(detail.solar, detail.weekday)}
            </p>
          </div>
          <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm leading-6">
            <div>
              <dt className="text-muted">Trực ngày</dt>
              <dd className="font-semibold">Trực {detail.truc}</dd>
            </div>
            <div>
              <dt className="text-muted">Tiết khí</dt>
              <dd className="font-semibold">{detail.solarTerm}</dd>
            </div>
            <div>
              <dt className="text-muted">Can Chi tháng</dt>
              <dd className="font-semibold">{detail.monthCanChi.label}</dd>
            </div>
            <div>
              <dt className="text-muted">Can Chi năm</dt>
              <dd className="font-semibold">{detail.yearCanChi.label}</dd>
            </div>
          </dl>
          <p className="mt-4 flex flex-wrap gap-2">
            <span
              className={`inline-flex items-center rounded-full border px-3 py-1 text-sm font-semibold ${
                detail.than.hoangDao
                  ? "border-emerald-700/40 bg-emerald-50 text-emerald-900"
                  : "border-line bg-ivory text-ink"
              }`}
            >
              {thanLabel(detail.than)} (tham khảo)
            </span>
            <span
              className={`inline-flex items-center rounded-full border px-3 py-1 text-sm font-semibold ${quality.className}`}
            >
              {quality.label}
            </span>
          </p>
          {detail.holidays.length > 0 ? (
            <div className="mt-3 flex flex-wrap gap-2">
              {detail.holidays.map((holiday) => (
                <Badge key={holiday} tone="red">{holiday}</Badge>
              ))}
            </div>
          ) : null}
        </Card>

        {/* Mobile: âm lịch first — people search "âm lịch hôm nay", so the
            lunar date must be on the first iPhone screen. Desktop keeps the
            dương | âm order. */}
        <Card className="double-frame-dark pattern-coins relative overflow-hidden border-night bg-night! p-5 pt-7 text-ivory max-md:order-first sm:p-6 sm:pt-8">
          <div aria-hidden="true" className="calendar-perforation absolute inset-x-4 top-1.5 h-2.5 opacity-50" />
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gold" />
          <p className="text-xs font-bold tracking-[0.18em] text-gold uppercase">
            Âm lịch
          </p>
          <div className="mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <p className="font-serif text-7xl leading-none font-bold text-gold sm:text-8xl" aria-hidden="true">
              {detail.lunar.day}
            </p>
            <p className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              {lunarDayLabel}
              <span className="font-semibold text-gold">
                {" "}· tháng {detail.lunar.month}
                {detail.lunar.leap ? " nhuận" : ""} âm lịch
              </span>
            </p>
          </div>
          <p className="mt-2 text-sm font-semibold text-ivory/90">
            {formatSolarLong(detail.solar, detail.weekday)} ·{" "}
            <span className={detail.than.hoangDao ? "text-emerald-300" : "text-gold"}>
              {thanLabel(detail.than)}
            </span>
          </p>
          <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 font-semibold">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/60 bg-ivory/10 py-0.5 pr-2.5 pl-1 text-gold">
              <ZodiacIcon chi={detail.yearCanChi.chiIndex} className="h-6 w-6" />
              Năm {detail.yearCanChi.label} · {zodiacOf(detail.yearCanChi.chiIndex).animal}
            </span>
            <span>
              ngày {detail.dayCanChi.label} ({zodiacOf(detail.dayCanChi.chiIndex).animal}) · {detail.napAm}
            </span>
          </p>
          <div className="mt-4">
            <MoonPhase
              lunarDay={detail.lunar.day}
              illumination={detail.moonIllumination}
              label={detail.moonPhaseLabel}
              size="lg"
              dark
            />
          </div>
          <div className="mt-4">
            <p className="text-sm font-semibold">Giờ hoàng đạo hôm nay</p>
            <ul className="mt-2 flex flex-wrap gap-1.5" aria-label="Giờ hoàng đạo">
              {detail.hoangDaoHours.map((hour) => (
                <li
                  key={hour.chi}
                  className="rounded-full border border-gold/60 bg-ivory/10 px-2.5 py-1 text-xs font-semibold text-ivory"
                >
                  {hour.chi} · {hour.range}
                </li>
              ))}
            </ul>
          </div>
        </Card>
      </div>

      <div className="mt-4 flex flex-wrap gap-3">
        {variant === "home" ? (
          <>
            <Link href="/lich-am#lich-thang" className={buttonLinkClass("primary")}>
              Xem lịch tháng này
              <ToolIcon name="arrow" className="h-4 w-4" />
            </Link>
            <Link href="#chon-tien-ich" className={buttonLinkClass("secondary")}>
              Chọn tiện ích
            </Link>
          </>
        ) : (
          <>
            <Link href="#lich-thang" className={buttonLinkClass("primary")}>
              Xem lịch tháng
              <ToolIcon name="arrow" className="h-4 w-4" />
            </Link>
            <Link href="/doi-ngay-am-duong" className={buttonLinkClass("secondary")}>
              Đổi ngày âm dương
            </Link>
          </>
        )}
        <ShareTodayButton detail={detail} />
      </div>
    </div>
  );
}
