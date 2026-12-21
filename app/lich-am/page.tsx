import type { Metadata } from "next";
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
import { MonthLinks } from "@/features/lunar-calendar/MonthLinks";
import { JsonLd } from "@/components/seo/JsonLd";
import { MonthCalendar } from "@/features/lunar-calendar/MonthCalendar";
import { calendarService } from "@/lib/services/calendar-service";
import { faqJsonLd, webPageJsonLd } from "@/lib/seo/jsonld";
import { ROUTES, buildMetadata } from "@/lib/seo/site";
import { LICH_AM_THANG_FAQ, LICH_AM_THANG_SEO } from "@/lib/seo/content";
import { TodayText } from "@/features/lunar-calendar/TodayText";
import { LichAmTodaySections } from "@/features/lunar-calendar/LichAmTodaySections";
import { TODAY_TEXT } from "@/lib/seo/today-text";

// "Today" parts are recomputed on the client from the real Vietnam date
// (TodayText, LichAmTodaySections, MonthCalendar), so a stale ISR page
// stays correct. 6h keeps KV writes low.
export const revalidate = 21600;

export const metadata: Metadata = buildMetadata(ROUTES.lichAm!);

export default function LichAmPage() {
  const today = calendarService.today();
  const faqs = LICH_AM_THANG_FAQ.map((faq) =>
    faq.question.startsWith("Lịch âm tháng này")
      ? {
          ...faq,
          answer: TODAY_TEXT.lichAmFaqMonth(today),
          answerNode: <TodayText kind="lichAmFaqMonth" serverToday={today} />,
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
        subtitle={<TodayText kind="lichAmSubtitle" serverToday={today} />}
      />

      <section id="lich-thang" aria-labelledby="lich-am-calendar" className="scroll-mt-24">
        <SectionHeading id="lich-am-calendar">
          Lịch âm dương tháng <TodayText kind="monthYear" serverToday={today} />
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

      <MonthLinks year={today.year} />
      <MonthLinks year={today.year + 1} className="mt-8" />

      <LichAmTodaySections serverToday={today} />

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
