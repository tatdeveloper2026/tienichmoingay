import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Disclaimer, FaqSection, PageHero, RelatedTools } from "@/components/layout/Sections";
import { JsonLd } from "@/components/seo/JsonLd";
import { buttonLinkClass } from "@/components/ui/primitives";
import { DayPageBody } from "@/features/lunar-calendar/DayPageBody";
import { dayDetail } from "@/lib/calendar/detail";
import { formatSolar } from "@/lib/calendar/format";
import {
  dayAnswer,
  dayDescription,
  dayFaqs,
  dayPath,
  dayTitle,
  indexableDays,
  isIndexableDay,
  isValidDay,
  parseDayParam,
} from "@/lib/calendar/day-page";
import { monthPath, parseMonthParam } from "@/lib/calendar/month-view";
import type { SolarDate } from "@/lib/calendar/types";
import { addDays, todayInVietnam } from "@/lib/calendar/lunar";
import { calendarService } from "@/lib/services/calendar-service";
import { faqJsonLd, webPageJsonLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/site";
import { yearParamSchema } from "@/lib/validation/schemas";

// Dữ liệu 1 ngày không đổi; chỉ cửa sổ index (theo hôm nay) dịch dần.
// Làm mới 1 lần/tuần. Đổi lại: ngày vừa vào/ra cửa sổ có thể giữ robots cũ tới 7 ngày.
// 25/12: dựng sẵn lúc build cả cửa sổ index (+21 ngày dư) — bot (GPTBot…) quét trang
// chưa dựng → Worker free bị cắt CPU (503/1102), lượt bị cắt còn làm treo trang khác.
export const dynamicParams = true;
export const revalidate = 604800;

export function generateStaticParams(): Array<{ year: string; month: string; day: string }> {
  const today = todayInVietnam();
  const days = indexableDays(today);
  const last = days[days.length - 1] ?? today;
  for (let i = 1; i <= 21; i++) days.push(addDays(last, i));
  return days.map((d) => ({ year: String(d.year), month: `thang-${d.month}`, day: `ngay-${d.day}` }));
}

type Params = Promise<{ year: string; month: string; day: string }>;

function parseParams(raw: { year: string; month: string; day: string }): SolarDate {
  const year = yearParamSchema.safeParse(raw.year);
  const month = parseMonthParam(raw.month);
  const day = parseDayParam(raw.day);
  if (!year.success || month === null || day === null) notFound();
  const solar = { day, month, year: year.data };
  if (!isValidDay(solar)) notFound();
  return solar;
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const solar = parseParams(await params);
  const detail = dayDetail(solar);
  const metadata = buildMetadata({
    path: dayPath(solar),
    title: dayTitle(detail),
    description: dayDescription(detail),
    lastModified: "2026-12-23",
    inSitemap: false,
    priority: 0.5,
    changeFrequency: "yearly",
  });
  return isIndexableDay(solar, calendarService.today())
    ? metadata
    : { ...metadata, robots: { index: false, follow: false } };
}

export default async function LichAmDayPage({ params }: { params: Params }) {
  const solar = parseParams(await params);
  const today = calendarService.today();
  const detail = dayDetail(solar);
  const s = formatSolar(solar);
  const faqs = dayFaqs(detail);
  const path = dayPath(solar);
  const breadcrumbs = [
    { name: "Trang chủ", path: "/" },
    { name: "Lịch Âm", path: "/lich-am" },
    { name: `Tháng ${solar.month}/${solar.year}`, path: monthPath(solar.month, solar.year) },
    { name: `Ngày ${s}`, path },
  ];

  return (
    <>
      <JsonLd
        data={webPageJsonLd({ path, name: `Lịch âm ngày ${s}`, description: dayAnswer(detail), breadcrumbs })}
      />
      <JsonLd data={faqJsonLd(faqs)} />
      <Breadcrumb items={breadcrumbs} />
      <PageHero
        eyebrow={`Lịch âm ${detail.weekdayLabel.toLowerCase()}`}
        title={`Lịch Âm Ngày ${s}`}
        subtitle={dayAnswer(detail)}
      />

      <DayPageBody
        detail={detail}
        relFor={(d) => (isIndexableDay(d, today) ? undefined : "nofollow")}
      />

      <div className="mt-8 flex flex-wrap gap-2">
        <Link href={monthPath(solar.month, solar.year)} className={buttonLinkClass("secondary")}>
          Lịch âm tháng {solar.month}/{solar.year}
        </Link>
        <Link href="/" className={buttonLinkClass("ghost")}>
          Lịch âm hôm nay
        </Link>
        <Link href="/lich-am/ngay-mai" className={buttonLinkClass("ghost")}>
          Lịch âm ngày mai
        </Link>
      </div>

      <RelatedTools currentPath={path} />
      <FaqSection faqs={faqs} />
      <Disclaimer />
    </>
  );
}
