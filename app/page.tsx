import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/layout/AdSlot";
import {
  ChonTienIch,
  Disclaimer,
  FaqSection,
  PageHero,
  SeoContent, SectionHeading } from "@/components/layout/Sections";
import { JsonLd } from "@/components/seo/JsonLd";
import { TodayHero } from "@/features/lunar-calendar/TodayHero";
import { MonthCalendar } from "@/features/lunar-calendar/MonthCalendar";
import { UpcomingStrip } from "@/features/lunar-calendar/UpcomingStrip";
import { VietLandscape } from "@/components/ui/VietLandscape";
import { PhotoFigure } from "@/components/ui/PhotoFigure";
import { PHOTOS } from "@/lib/photos";
import { calendarService } from "@/lib/services/calendar-service";
import { faqJsonLd, webPageJsonLd } from "@/lib/seo/jsonld";
import { ROUTES, buildMetadata } from "@/lib/seo/site";
import { LICH_AM_FAQ, LICH_AM_SEO } from "@/lib/seo/content";
import { formatLunarLong } from "@/lib/calendar/format";

// "Today" content: ISR refresh every 30 minutes so the server HTML
// always carries the current Vietnam date without per-request cost.
export const revalidate = 1800;

export const metadata: Metadata = buildMetadata(ROUTES.home!);

export default function HomePage() {
  const today = calendarService.today();
  const detail = calendarService.todayDetail();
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
          path: "/",
          name: ROUTES.home!.title,
          description: ROUTES.home!.description,
          breadcrumbs: [{ name: "Trang chủ", path: "/" }],
        })}
      />
      <JsonLd data={faqJsonLd(faqs)} />

      <PageHero
        eyebrow="Lịch vạn niên Việt Nam"
        title="Lịch Âm Hôm Nay"
        subtitle="Hôm nay là ngày âm nào, giờ nào đẹp, sắp tới có Rằm hay lễ gì — xem nhanh tại đây, tính theo giờ Việt Nam."
      />
      <TodayHero detail={detail} variant="home" />

      <UpcomingStrip />

      <div className="mt-10 grid gap-4 sm:grid-cols-5">
        <figure className="double-frame overflow-hidden rounded-[1.6rem] sm:col-span-3">
          <VietLandscape variant="home" className="block h-44 w-full sm:h-full sm:min-h-60" />
          <figcaption className="sr-only">
            Minh họa trăng khuyết trên mái đình, núi và sông Việt Nam
          </figcaption>
        </figure>
        <PhotoFigure
          photo={PHOTOS.muCangChai}
          className="sm:col-span-2"
          imgClassName="h-52 sm:h-60"
          sizes="(max-width: 640px) 100vw, (max-width: 1152px) 40vw, 432px"
        />
      </div>

      <ChonTienIch className="mt-12" />

      <section aria-labelledby="home-calendar" className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <SectionHeading id="home-calendar">Lịch tháng {today.month}/{today.year}</SectionHeading>
          <Link href="/lich-am" className="text-sm font-semibold text-primary">
            Mở trang Lịch Âm đầy đủ →
          </Link>
        </div>
        <div className="mt-5">
          <MonthCalendar
            initialMonth={today.month}
            initialYear={today.year}
            today={today}
          />
        </div>
      </section>

      <div className="my-10">
        <AdSlot slot="home-after-calendar" variant="in-content" />
      </div>

      <SeoContent
        title="Lịch Âm Việt Nam — Tra Cứu Lịch Vạn Niên"
        intro="Lịch âm Việt Nam là lịch âm dương kết hợp, tính theo múi giờ UTC+7. Dưới đây là những điều cần biết để xem lịch âm hôm nay, đổi ngày âm dương và theo dõi các ngày lễ truyền thống."
        blocks={LICH_AM_SEO}
      />
      <FaqSection faqs={faqs} />
      <Disclaimer />
    </>
  );
}
