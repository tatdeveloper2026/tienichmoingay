import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/layout/AdSlot";
import { Breadcrumb, homeBreadcrumb } from "@/components/layout/Breadcrumb";
import {
  ChonTienIch,
  Disclaimer,
  FaqSection,
  PageHero,
  SeoContent, SectionHeading } from "@/components/layout/Sections";
import { JsonLd } from "@/components/seo/JsonLd";
import { MonthCalendar } from "@/features/lunar-calendar/MonthCalendar";
import { TodayHero } from "@/features/lunar-calendar/TodayHero";
import { calendarService } from "@/lib/services/calendar-service";
import { faqJsonLd, webPageJsonLd } from "@/lib/seo/jsonld";
import { ROUTES, buildMetadata } from "@/lib/seo/site";
import { LICH_AM_FAQ, LICH_AM_SEO } from "@/lib/seo/content";
import { formatLunar, formatLunarLong, formatSolar } from "@/lib/calendar/format";
import { Card } from "@/components/ui/primitives";

// Depends on "today" in Vietnam: ISR every 30 minutes.
export const revalidate = 1800;

export const metadata: Metadata = buildMetadata(ROUTES.lichAm!);

export default function LichAmPage() {
  const today = calendarService.today();
  const detail = calendarService.todayDetail();
  const upcoming = calendarService.upcomingRamMung1(6);
  const faqs = LICH_AM_FAQ.map((faq) =>
    faq.question.startsWith("Lịch âm hôm nay")
      ? {
          ...faq,
          answer: `Hôm nay là ${formatLunarLong(detail.lunar)}, năm ${detail.yearCanChi.label}, ngày ${detail.dayCanChi.label}, tiết khí ${detail.solarTerm} (múi giờ Việt Nam UTC+7).`,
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
          breadcrumbs: homeBreadcrumb("Lịch Âm", "/lich-am"),
        })}
      />
      <JsonLd data={faqJsonLd(faqs)} />

      <Breadcrumb items={homeBreadcrumb("Lịch Âm", "/lich-am")} />
      <PageHero
        eyebrow="Lịch vạn niên Việt Nam"
        title="Lịch Âm Hôm Nay"
        subtitle="Lịch tháng âm dương để tra ngày giỗ, Rằm, mùng 1 và ngày lễ. Bấm vào một ngày để xem Can Chi, trực và giờ hoàng đạo."
      />
      <TodayHero detail={detail} />

      <section id="lich-thang" aria-labelledby="lich-am-calendar" className="mt-10 scroll-mt-24">
        <SectionHeading id="lich-am-calendar">Lịch tháng âm dương</SectionHeading>
        <p className="mt-2 max-w-3xl leading-7 text-muted">
          Số lớn là ngày dương, số nhỏ phía dưới là ngày âm. Ô viền vàng là
          mùng 1 và Rằm. Tra được từ năm 1900 đến 2100.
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

      <div className="my-10">
        <AdSlot slot="lich-am-after-calendar" variant="in-content" />
      </div>

      <section aria-labelledby="lich-am-upcoming">
        <SectionHeading id="lich-am-upcoming">Rằm và mùng 1 sắp tới</SectionHeading>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {upcoming.map((item) => (
            <li key={formatSolar(item.solar)}>
              <Card className="h-full p-5">
                <p className="font-bold">
                  {item.lunar.day === 15 ? "Rằm" : "Mùng 1"} tháng {item.lunar.month}
                  {item.lunar.leap ? " nhuận" : ""}
                </p>
                <p className="mt-1 text-sm text-muted">
                  {item.weekdayLabel}, {formatSolar(item.solar)} dương lịch ·
                  âm lịch {formatLunar(item.lunar)}
                </p>
              </Card>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm">
          <Link href="/ngay-ram-mung-1" className="font-semibold text-primary">
            Xem đủ 12 mốc rằm — mùng 1 →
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
        title="Lịch Âm Việt Nam – Lịch Vạn Niên"
        intro="Hiểu đúng lịch âm giúp bạn chủ động ngày giỗ, ngày lễ, rằm và mùng 1 trong năm. Các mục dưới đây giải thích ngắn gọn cách lịch âm Việt Nam vận hành."
        blocks={LICH_AM_SEO}
      />

      <div className="my-10">
        <AdSlot slot="lich-am-in-seo" variant="in-content" />
      </div>

      <FaqSection faqs={faqs} />
      <div className="mt-10">
        <AdSlot slot="lich-am-bottom" variant="bottom" />
      </div>
      <Disclaimer />
    </>
  );
}
