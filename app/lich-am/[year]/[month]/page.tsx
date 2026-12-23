import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Disclaimer, FaqSection, PageHero, RelatedTools, SectionHeading } from "@/components/layout/Sections";
import { JsonLd } from "@/components/seo/JsonLd";
import { Card, buttonLinkClass } from "@/components/ui/primitives";
import { MonthLinks } from "@/features/lunar-calendar/MonthLinks";
import { MonthCalendar } from "@/features/lunar-calendar/MonthCalendar";
import { yearCanChi } from "@/lib/calendar/canchi";
import { formatSolar } from "@/lib/calendar/format";
import type { DayDetail } from "@/lib/calendar/types";
import {
  adjacentMonth,
  isIndexableMonth,
  monthPath,
  monthView,
  parseMonthParam,
} from "@/lib/calendar/month-view";
import { calendarService } from "@/lib/services/calendar-service";
import { dayPath, isIndexableDay } from "@/lib/calendar/day-page";
import { faqJsonLd, webPageJsonLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/site";
import { yearParamSchema } from "@/lib/validation/schemas";

// Nội dung tháng là dữ liệu lịch cố định; chỉ ô "hôm nay" trong lịch đổi
// (MonthCalendar tự tính lại ở trình duyệt). Dựng sẵn 24 tháng được index,
// tháng khác (1900–2100) dựng khi có người vào, noindex.
export const dynamicParams = true;
export const revalidate = 86400;

export function generateStaticParams(): Array<{ year: string; month: string }> {
  const year = calendarService.today().year;
  return [year, year + 1].flatMap((y) =>
    Array.from({ length: 12 }, (_, i) => ({ year: String(y), month: `thang-${i + 1}` })),
  );
}

function parseParams(rawYear: string, rawMonth: string): { year: number; month: number } {
  const year = yearParamSchema.safeParse(rawYear);
  const month = parseMonthParam(rawMonth);
  if (!year.success || month === null) notFound();
  return { year: year.data, month };
}

const lunarShort = (d: DayDetail) => `${d.lunar.day}/${d.lunar.month}${d.lunar.leap ? " nhuận" : ""}`;
const lunarMonthLabel = (m: { month: number; leap: boolean }) =>
  `tháng ${m.month === 1 ? "Giêng" : m.month === 12 ? "Chạp" : m.month}${m.leap ? " nhuận" : ""}`;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ year: string; month: string }>;
}): Promise<Metadata> {
  const { year: rawYear, month: rawMonth } = await params;
  const { year, month } = parseParams(rawYear, rawMonth);
  const view = monthView(month, year);
  const first = view.days[0]!;
  const last = view.days.at(-1)!;
  const metadata = buildMetadata({
    path: monthPath(month, year),
    title: `Lịch Âm Tháng ${month}/${year} — Ngày Tốt, Rằm, Mùng 1, Ngày Lễ`,
    description:
      `Lịch âm tháng ${month} năm ${year}: âm lịch từ ${lunarShort(first)} đến ${lunarShort(last)}, ` +
      `${view.goodDays.length} ngày tốt, ngày Rằm, mùng 1, ngày lễ và tiết khí trong tháng.`,
    lastModified: "2026-12-21",
    inSitemap: false,
    priority: 0.6,
    changeFrequency: "monthly",
  });
  return isIndexableMonth(year, calendarService.today().year)
    ? metadata
    : { ...metadata, robots: { index: false, follow: false } };
}

function DayList({ items }: { items: { detail: DayDetail; note: string }[] }) {
  return (
    <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {items.map(({ detail, note }) => (
        <li key={`${formatSolar(detail.solar)}-${note}`}>
          <Card className="h-full p-4">
            <p className="font-bold">
              {detail.weekdayLabel}, {formatSolar(detail.solar)}
            </p>
            <p className="mt-1 text-sm text-muted">
              Âm lịch {lunarShort(detail)} · {note}
            </p>
          </Card>
        </li>
      ))}
    </ul>
  );
}

export default async function LichAmMonthPage({
  params,
}: {
  params: Promise<{ year: string; month: string }>;
}) {
  const { year: rawYear, month: rawMonth } = await params;
  const { year, month } = parseParams(rawYear, rawMonth);
  const today = calendarService.today();
  const view = monthView(month, year);
  const first = view.days[0]!;
  const last = view.days.at(-1)!;
  const prev = adjacentMonth(month, year, -1);
  const next = adjacentMonth(month, year, 1);
  const lunarSpan = view.lunarMonths
    .map((m) => `${lunarMonthLabel(m)} năm ${yearCanChi(m.year).label}`)
    .join(" sang ");
  const ram = view.moonDays.filter((m) => m.kind === "ram");
  const mung1 = view.moonDays.filter((m) => m.kind === "mung-1");

  const faqs = [
    {
      question: `Tháng ${month}/${year} là tháng mấy âm lịch?`,
      answer: `Tháng ${month} năm ${year} dương lịch đi qua ${lunarSpan}: ngày 1/${month} là ${lunarShort(first)} âm lịch, ngày ${last.solar.day}/${month} là ${lunarShort(last)} âm lịch.`,
    },
    {
      question: `Rằm và mùng 1 trong tháng ${month}/${year} vào ngày nào?`,
      answer:
        [
          mung1.length ? `Mùng 1: ${mung1.map((m) => `${m.detail.weekdayLabel} ${formatSolar(m.detail.solar)} (${lunarMonthLabel(m.detail.lunar)})`).join("; ")}.` : "",
          ram.length ? `Rằm: ${ram.map((m) => `${m.detail.weekdayLabel} ${formatSolar(m.detail.solar)} (${lunarMonthLabel(m.detail.lunar)})`).join("; ")}.` : "",
        ]
          .filter(Boolean)
          .join(" ") || `Tháng ${month}/${year} không có ngày mùng 1 hay Rằm.`,
    },
    {
      question: `Tháng ${month}/${year} có bao nhiêu ngày tốt?`,
      answer: `Có ${view.hoangDao.length} ngày hoàng đạo, trong đó ${view.goodDays.length} ngày vừa hoàng đạo vừa có trực tốt (từ 70 điểm cho việc chung)${view.goodDays.length ? `: ${view.goodDays.map((g) => formatSolar(g.detail.solar).slice(0, 5)).join(", ")}` : ""}. Đây là thông tin tham khảo theo lịch vạn niên.`,
    },
  ];

  const breadcrumbs = [
    { name: "Trang chủ", path: "/" },
    { name: "Lịch Âm", path: "/lich-am" },
    { name: `Lịch Âm ${year}`, path: `/lich-am/${year}` },
    { name: `Tháng ${month}/${year}`, path: monthPath(month, year) },
  ];

  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          path: monthPath(month, year),
          name: `Lịch Âm Tháng ${month} Năm ${year}`,
          description: `Lịch âm tháng ${month}/${year}: ${lunarSpan}.`,
          breadcrumbs,
        })}
      />
      <JsonLd data={faqJsonLd(faqs)} />
      <Breadcrumb items={breadcrumbs} />
      <PageHero
        eyebrow={`Lịch âm năm ${year}`}
        title={`Lịch Âm Tháng ${month} Năm ${year}`}
        subtitle={`Từ ${formatSolar(first.solar)} (âm lịch ${lunarShort(first)}) đến ${formatSolar(last.solar)} (âm lịch ${lunarShort(last)}) — ${lunarSpan}.`}
      >
        <div className="mt-5 flex flex-wrap gap-2">
          <Link href={monthPath(prev.month, prev.year)} rel={isIndexableMonth(prev.year, today.year) ? undefined : "nofollow"} className={buttonLinkClass("secondary")}>
            ← Tháng {prev.month}/{prev.year}
          </Link>
          <Link href={monthPath(next.month, next.year)} rel={isIndexableMonth(next.year, today.year) ? undefined : "nofollow"} className={buttonLinkClass("secondary")}>
            Tháng {next.month}/{next.year} →
          </Link>
          <Link href={`/lich-am/${year}`} className={buttonLinkClass("ghost")}>
            Cả năm {year}
          </Link>
        </div>
      </PageHero>

      <section aria-labelledby="month-calendar">
        <SectionHeading id="month-calendar">
          Lịch âm dương tháng {month}/{year}
        </SectionHeading>
        <p className="mt-2 max-w-3xl leading-7 text-muted">
          Số lớn là ngày dương, số nhỏ là ngày âm. Bấm vào một ngày để xem Can Chi, trực, giờ hoàng đạo.
        </p>
        <div className="mt-5">
          <MonthCalendar initialMonth={month} initialYear={year} today={today} layout="side" />
        </div>
      </section>

      <section aria-labelledby="month-moon" className="mt-12">
        <SectionHeading id="month-moon">Mùng 1 và Rằm tháng {month}/{year}</SectionHeading>
        {view.moonDays.length ? (
          <DayList
            items={view.moonDays.map(({ detail, kind }) => ({
              detail,
              note: `${kind === "ram" ? "Rằm" : "Mùng 1"} ${lunarMonthLabel(detail.lunar)}`,
            }))}
          />
        ) : (
          <p className="mt-3 text-muted">Tháng này không có ngày mùng 1 hay Rằm.</p>
        )}
      </section>

      <section aria-labelledby="month-good" className="mt-12">
        <SectionHeading id="month-good">Ngày tốt tháng {month}/{year}</SectionHeading>
        <p className="mt-2 max-w-3xl leading-7 text-muted">
          Tháng {month}/{year} có {view.hoangDao.length} ngày hoàng đạo. {view.goodDays.length} ngày dưới đây vừa
          hoàng đạo vừa có trực tốt (từ 70 điểm cho việc chung) — cùng cách chấm với trang Xem Ngày Tốt. Việc lớn như
          cưới hỏi, khai trương, động thổ nên tra thêm theo mục đích và tuổi.
        </p>
        {view.goodDays.length ? (
          <DayList
            items={view.goodDays.map(({ detail, score }) => ({
              detail,
              note: `${detail.dayCanChi.label} · ${detail.than.name} · trực ${detail.truc} · ${score} điểm`,
            }))}
          />
        ) : null}
        <p className="mt-4 text-sm">
          <Link href="/ngay-tot" className="font-semibold text-primary">
            Xem ngày tốt theo mục đích (cưới hỏi, khai trương, xuất hành…) →
          </Link>
        </p>
      </section>

      {view.holidays.length ? (
        <section aria-labelledby="month-holidays" className="mt-12">
          <SectionHeading id="month-holidays">Ngày lễ tháng {month}/{year}</SectionHeading>
          <DayList items={view.holidays.map(({ detail, names }) => ({ detail, note: names.join(", ") }))} />
        </section>
      ) : null}

      {view.solarTerms.length ? (
        <section aria-labelledby="month-terms" className="mt-12">
          <SectionHeading id="month-terms">Tiết khí tháng {month}/{year}</SectionHeading>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {view.solarTerms.map((term) => (
              <li key={term.name}>
                <Card className="flex items-center justify-between gap-4 p-4">
                  <span className="font-semibold">{term.name}</span>
                  <span className="text-sm text-muted">bắt đầu {formatSolar(term.date)}</span>
                </Card>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section aria-labelledby="month-days" className="mt-12">
        <SectionHeading id="month-days">Xem từng ngày tháng {month}/{year}</SectionHeading>
        <p className="mt-2 max-w-3xl leading-7 text-muted">
          Mỗi ngày có trang riêng: ngày âm, tốt hay xấu, việc nên làm, tuổi xung, giờ hoàng đạo.
        </p>
        <ul className="mt-5 grid grid-cols-4 gap-2 sm:grid-cols-7">
          {view.days.map((d) => (
            <li key={d.solar.day}>
              <Link
                href={dayPath(d.solar)}
                rel={isIndexableDay(d.solar, today) ? undefined : "nofollow"}
                className="flex min-h-11 flex-col items-center justify-center rounded-xl border border-line bg-paper px-1 py-1.5 text-center hover:border-gold"
              >
                <span className="text-sm font-bold">{d.solar.day}/{month}</span>
                <span className="text-xs text-muted">{lunarShort(d)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <MonthLinks year={year} current={month} />

      <RelatedTools currentPath={monthPath(month, year)} />
      <FaqSection faqs={faqs} />
      <Disclaimer />
    </>
  );
}
