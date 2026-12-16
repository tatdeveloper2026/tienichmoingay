import type { Metadata } from "next";
import { AdSlot } from "@/components/layout/AdSlot";
import { Breadcrumb, homeBreadcrumb } from "@/components/layout/Breadcrumb";
import {
  Disclaimer,
  FaqSection,
  PageHero,
  RelatedTools,
  SeoContent,
} from "@/components/layout/Sections";
import { JsonLd } from "@/components/seo/JsonLd";
import { HolidayTool } from "@/features/lich-ngay-le/HolidayTool";
import { VietLandscape } from "@/components/ui/VietLandscape";
import { PhotoFigure } from "@/components/ui/PhotoFigure";
import { PHOTOS } from "@/lib/photos";
import { formatSolar } from "@/lib/calendar/format";
import { calendarService } from "@/lib/services/calendar-service";
import { holidayService } from "@/lib/services/holiday-service";
import { NGAY_LE_FAQ, NGAY_LE_SEO } from "@/lib/seo/content";
import { faqJsonLd, webPageJsonLd } from "@/lib/seo/jsonld";
import { ROUTES, buildMetadata } from "@/lib/seo/site";

// Depends on "today" for the countdown: ISR every hour.
export const revalidate = 3600;
export const metadata: Metadata = buildMetadata(ROUTES.lichNgayLe!);

export default function LichNgayLePage() {
  const today = calendarService.today();
  const holidays = holidayService.holidaysInYear(today.year, today);
  const nextHoliday = holidayService.nextHoliday(today);
  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          path: "/lich-ngay-le-viet-nam",
          name: ROUTES.lichNgayLe!.title,
          description: ROUTES.lichNgayLe!.description,
          breadcrumbs: homeBreadcrumb("Lịch Ngày Lễ Việt Nam", "/lich-ngay-le-viet-nam"),
          application: true,
        })}
      />
      <JsonLd data={faqJsonLd(NGAY_LE_FAQ)} />
      <Breadcrumb items={homeBreadcrumb("Lịch Ngày Lễ Việt Nam", "/lich-ngay-le-viet-nam")} />
      <PageHero
        eyebrow="Tiện ích ngày tháng"
        title="Lịch Ngày Lễ Việt Nam"
        subtitle={`Ngày lễ dương lịch và âm lịch năm ${today.year}, quy đổi bằng thuật toán lịch âm thật. Lễ sắp tới: ${nextHoliday.def.name} vào ${formatSolar(nextHoliday.solar)}.`}
      />
      <HolidayTool
        today={today}
        initialYear={today.year}
        initialHolidays={holidays}
        nextHoliday={nextHoliday}
      />
      <div className="mt-10 grid gap-4 sm:grid-cols-5">
        <figure className="double-frame overflow-hidden rounded-[1.6rem] sm:col-span-3">
          <VietLandscape
            variant="holiday"
            title="Minh họa đèn lồng lễ hội trên mái đình và sông Việt Nam"
            className="block h-44 w-full sm:h-full sm:min-h-60"
          />
        </figure>
        <PhotoFigure
          photo={PHOTOS.hoiAnLanterns}
          className="sm:col-span-2"
          imgClassName="h-64 object-[50%_35%] sm:h-60"
          sizes="(max-width: 640px) 100vw, 40vw"
        />
      </div>
      <div className="my-10">
        <AdSlot slot="ngay-le-in-content" variant="in-content" />
      </div>
      <RelatedTools currentPath="/lich-ngay-le-viet-nam" />
      <SeoContent
        title="Ngày lễ Việt Nam — âm lịch và dương lịch"
        intro="Hiểu rõ ngày lễ nào cố định theo dương lịch, ngày nào theo âm lịch giúp bạn chủ động kế hoạch nghỉ ngơi, cúng lễ và sum họp gia đình."
        blocks={NGAY_LE_SEO}
      />
      <FaqSection faqs={NGAY_LE_FAQ} />
      <div className="mt-10">
        <AdSlot slot="ngay-le-bottom" variant="bottom" />
      </div>
      <Disclaimer />
    </>
  );
}
