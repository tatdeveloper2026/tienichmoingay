import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/layout/AdSlot";
import { Breadcrumb, homeBreadcrumb } from "@/components/layout/Breadcrumb";
import {
  ChonTienIch,
  Disclaimer,
  FaqSection,
  PageHero,
  SeoContent,
  SectionHeading,
} from "@/components/layout/Sections";
import { JsonLd } from "@/components/seo/JsonLd";
import { MonthCalendar } from "@/features/lunar-calendar/MonthCalendar";
import { calendarService } from "@/lib/services/calendar-service";
import { faqJsonLd, webPageJsonLd } from "@/lib/seo/jsonld";
import { ROUTES, buildMetadata } from "@/lib/seo/site";
import { LICH_AM_THANG_FAQ, LICH_AM_THANG_SEO } from "@/lib/seo/content";
import { formatLunar, formatSolar } from "@/lib/calendar/format";
import { addDays, diffDays } from "@/lib/calendar/lunar";
import type { LunarMonthInfo, SolarDate } from "@/lib/calendar/types";
import { Badge, Card } from "@/components/ui/primitives";

// Depends on "today" in Vietnam: ISR every 30 minutes.
export const revalidate = 1800;

export const metadata: Metadata = buildMetadata(ROUTES.lichAm!);

interface MonthSpan extends LunarMonthInfo {
  lastSolar: SolarDate;
}

/** Lunar months that overlap the given solar month (usually two). */
function lunarMonthsInSolarMonth(month: number, year: number, lunarYear: number): MonthSpan[] {
  const first: SolarDate = { day: 1, month, year };
  const nextFirst: SolarDate =
    month === 12 ? { day: 1, month: 1, year: year + 1 } : { day: 1, month: month + 1, year };
  const last = addDays(nextFirst, -1);
  return [lunarYear - 1, lunarYear, lunarYear + 1]
    .flatMap((y) => calendarService.lunarYear(y).months)
    .map((m) => ({ ...m, lastSolar: addDays(m.firstSolar, m.days - 1) }))
    .filter((m) => diffDays(m.firstSolar, last) >= 0 && diffDays(first, m.lastSolar) >= 0);
}

export default function LichAmPage() {
  const today = calendarService.today();
  const detail = calendarService.todayDetail();
  const months = lunarMonthsInSolarMonth(today.month, today.year, detail.lunar.year);
  const upcoming = calendarService.upcomingRamMung1(4);
  const current = months.find(
    (m) => diffDays(m.firstSolar, today) >= 0 && diffDays(today, m.lastSolar) >= 0,
  );

  const faqs = LICH_AM_THANG_FAQ.map((faq) =>
    current && faq.question.startsWith("Lịch âm tháng này")
      ? {
          ...faq,
          answer: `Tháng ${current.month}${current.leap ? " nhuận" : ""} âm lịch năm ${detail.yearCanChi.label} bắt đầu ngày ${formatSolar(current.firstSolar)}, Rằm vào ${formatSolar(current.fullMoonSolar)} và kết thúc ngày ${formatSolar(current.lastSolar)} dương lịch (${current.days} ngày, tháng ${current.days === 30 ? "đủ" : "thiếu"}). Tính theo múi giờ Việt Nam (UTC+7).`,
        }
      : faq,
  );

  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          path: "/lich-am",
          name: ROUTES.lichAm!.title,
          description: ROUTES.lichAm!.description,
          breadcrumbs: homeBreadcrumb("Lịch Âm Tháng Này", "/lich-am"),
        })}
      />
      <JsonLd data={faqJsonLd(faqs)} />

      <Breadcrumb items={homeBreadcrumb("Lịch Âm Tháng Này", "/lich-am")} />
      <PageHero
        eyebrow="Lịch âm theo tháng"
        title="Lịch Âm Tháng Này"
        subtitle={`Lịch âm dương tháng ${today.month}/${today.year}: xem ngày âm từng ô, mùng 1, Rằm, tháng đủ hay thiếu và tháng nhuận. Chuyển sang tháng bất kỳ từ 1900 đến 2100.`}
      />

      <section id="lich-thang" aria-labelledby="lich-am-calendar" className="scroll-mt-24">
        <SectionHeading id="lich-am-calendar">
          Lịch âm dương tháng {today.month}/{today.year}
        </SectionHeading>
        <p className="mt-2 max-w-3xl leading-7 text-muted">
          Số lớn là ngày dương, số nhỏ phía dưới là ngày âm. Ô viền vàng là
          mùng 1 và Rằm. Bấm vào một ngày để xem Can Chi, trực và giờ hoàng đạo.
        </p>
        <div className="mt-5">
          <MonthCalendar
            initialMonth={today.month}
            initialYear={today.year}
            today={today}
            layout="side"
          />
        </div>
      </section>

      <AdSlot slot="lich-am-after-calendar" variant="in-content" className="mt-10" />

      <section aria-labelledby="lich-am-months" className="mt-10">
        <SectionHeading id="lich-am-months">
          Tháng âm lịch trong tháng {today.month}/{today.year}
        </SectionHeading>
        <p className="mt-2 max-w-3xl leading-7 text-muted">
          Tờ lịch dương tháng {today.month} chứa {months.length} tháng âm. Hôm nay là
          ngày {formatLunar(detail.lunar)} âm lịch.
        </p>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2">
          {months.map((m) => {
            const isCurrent = m === current;
            return (
              <li key={`${formatSolar(m.firstSolar)}`}>
                <Card className="h-full p-5">
                  <p className="font-bold">
                    Tháng {m.month}
                    {m.leap ? " nhuận" : ""} âm lịch{" "}
                    {isCurrent ? <Badge tone="gold">đang diễn ra</Badge> : null}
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
            );
          })}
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

      <div className="mt-14 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0">
          <ChonTienIch heading="Chọn tiện ích" />
        </div>
        <AdSlot slot="lich-am-sidebar" variant="sidebar" className="lg:sticky lg:top-24" />
      </div>

      <SeoContent
        title="Cách xem lịch âm theo tháng"
        intro="Lịch tháng âm dương cho biết mỗi ngày dương ứng với ngày âm nào, tháng âm nào đang diễn ra và khi nào tới Rằm, mùng 1. Các mục dưới đây giải thích những điểm hay gây nhầm lẫn."
        blocks={LICH_AM_THANG_SEO}
      />

      <AdSlot slot="lich-am-in-seo" variant="in-content" className="mt-10" />

      <FaqSection faqs={faqs} />
      <AdSlot slot="lich-am-bottom" variant="bottom" className="mt-10" />
      <Disclaimer />
    </>
  );
}
