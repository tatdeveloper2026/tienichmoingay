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
import { TodayText } from "@/features/lunar-calendar/TodayText";
import { TODAY_TEXT } from "@/lib/seo/today-text";

// "Today" bits (TodayHero, UpcomingStrip, TodayText, MonthCalendar) are
// recomputed on the client from the real Vietnam date, so a stale ISR
// page is still correct; the server HTML only needs to be roughly
// current for SEO. 3h keeps KV writes low.
export const revalidate = 10800;

export const metadata: Metadata = buildMetadata(ROUTES.home!);

export default function HomePage() {
  const today = calendarService.today();
  const detail = calendarService.dayDetail(today);
  const todayFaqs = [
    { question: "Nay là ngày gì âm lịch, mùng mấy?", kind: "homeFaqWhatDay" },
    { question: "Hôm nay giờ nào đẹp?", kind: "homeFaqGoodHours" },
  ] as const;
  const baseFaqs = LICH_AM_FAQ.map((faq) =>
    faq.question.startsWith("Lịch âm hôm nay")
      ? {
          ...faq,
          answer: TODAY_TEXT.homeFaqToday(today),
          answerNode: <TodayText kind="homeFaqToday" serverToday={today} />,
        }
      : faq,
  );
  const faqs = [
    ...todayFaqs.map(({ question, kind }) => ({
      question,
      answer: TODAY_TEXT[kind](today),
      answerNode: <TodayText kind={kind} serverToday={today} />,
    })),
    ...baseFaqs,
  ];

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
        subtitle={<TodayText kind="homeSubtitle" serverToday={today} />}
      />
      <TodayHero detail={detail} variant="home" />
      <p className="mt-4 text-sm">
        <Link href="/lich-am/ngay-mai" className="font-semibold text-primary">
          Lịch âm ngày mai: ngày bao nhiêu âm, tốt hay xấu →
        </Link>
      </p>

      <UpcomingStrip serverToday={today} />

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
      <p className="mt-5 text-sm">
        <Link href="/ki-tu-dac-biet" className="font-semibold text-primary">
          Mới: Kí tự đặc biệt — chữ đẹp, ký hiệu cho tên game và bio, copy 1 chạm →
        </Link>
      </p>

      <section aria-labelledby="home-calendar" className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <SectionHeading id="home-calendar">Lịch tháng <TodayText kind="monthYear" serverToday={today} /></SectionHeading>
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

      <AdSlot slot="home-after-calendar" variant="in-content" className="my-10" />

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
