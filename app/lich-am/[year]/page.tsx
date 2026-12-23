import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/layout/AdSlot";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import {
  Disclaimer,
  FaqSection,
  PageHero,
  RelatedTools,
  SeoContent, SectionHeading } from "@/components/layout/Sections";
import { MonthLinks } from "@/features/lunar-calendar/MonthLinks";
import { JsonLd } from "@/components/seo/JsonLd";
import { calendarService } from "@/lib/services/calendar-service";
import { faqJsonLd, webPageJsonLd } from "@/lib/seo/jsonld";
import { indexableYearRange, isIndexableYear, yearMetadata } from "@/lib/seo/site";
import { yearParamSchema } from "@/lib/validation/schemas";
import { formatSolar } from "@/lib/calendar/format";
import { isGoodDay, scoreDay } from "@/lib/calendar/detail";
import { addDays, diffDays } from "@/lib/calendar/lunar";
import { Badge, Card, buttonLinkClass } from "@/components/ui/primitives";

// Pre-render the indexable window and generate the rest on demand
// (1900–2100, validated — anything else 404s). Revalidate daily so
// "ngày tốt sắp tới" and the noindex window follow the current date.
export const dynamicParams = true;
export const revalidate = 86400;

export function generateStaticParams(): Array<{ year: string }> {
  // calendarService.today() is the date in Vietnam (UTC+7).
  const { from, to } = indexableYearRange(calendarService.today().year);
  return Array.from({ length: to - from + 1 }, (_, i) => ({
    year: String(from + i),
  }));
}

function parseYear(raw: string): number {
  const parsed = yearParamSchema.safeParse(raw);
  if (!parsed.success) notFound();
  return parsed.data;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ year: string }>;
}): Promise<Metadata> {
  const { year: rawYear } = await params;
  const year = parseYear(rawYear);
  const info = calendarService.lunarYear(year);
  return yearMetadata(
    year,
    info.canChi.label,
    formatSolar(info.tet),
    info.leapMonth,
    calendarService.today().year,
  );
}

export default async function LichAmYearPage({
  params,
}: {
  params: Promise<{ year: string }>;
}) {
  const { year: rawYear } = await params;
  const year = parseYear(rawYear);
  const info = calendarService.lunarYear(year);
  const today = calendarService.today();

  // Good-day statistics for the lunar year: hoàng đạo + trực score ≥ 70,
  // same rule as /ngay-tot.
  const yearDays = Array.from({ length: info.totalDays }, (_, i) =>
    addDays(info.tet, i),
  );
  const goodCount = yearDays.filter(
    (date) => isGoodDay(scoreDay(calendarService.dayDetail(date), "viec-chung")),
  ).length;
  const upcomingGood =
    diffDays(today, info.tet) <= 0
      ? calendarService
          .upcomingGoodDays("viec-chung", 60)
          .filter((day) => day.detail.lunar.year === year)
          .slice(0, 6)
      : [];

  const faqs = [
    {
      question: `Tết Nguyên Đán năm ${year} là ngày nào?`,
      answer: `Mùng 1 Tết năm ${year} (${info.canChi.label}) rơi vào ${formatSolar(info.tet)} dương lịch.`,
    },
    {
      question: `Năm ${year} có tháng nhuận không?`,
      answer: info.leapMonth
        ? `Có. Năm ${year} nhuận tháng ${info.leapMonth}, tổng cộng ${info.totalDays} ngày với 13 tháng âm lịch.`
        : `Không. Năm ${year} có 12 tháng âm lịch, tổng cộng ${info.totalDays} ngày.`,
    },
    {
      question: `Năm ${year} là năm con gì, mệnh gì?`,
      answer: `Năm ${year} là năm ${info.canChi.label}, ngũ hành nạp âm ${info.napAm}. Can Chi năm đổi vào mùng 1 Tết ${formatSolar(info.tet)}, không phải 1/1 dương lịch.`,
    },
  ];

  const breadcrumbs = [
    { name: "Trang chủ", path: "/" },
    { name: "Lịch Âm", path: "/lich-am" },
    { name: `Lịch Âm ${year}`, path: `/lich-am/${year}` },
  ];

  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          path: `/lich-am/${year}`,
          name: `Lịch Âm ${year} — Năm ${info.canChi.label}`,
          description: `Lịch âm năm ${year} (${info.canChi.label}), Tết ${formatSolar(info.tet)}${info.leapMonth ? `, nhuận tháng ${info.leapMonth}` : ""}.`,
          breadcrumbs,
        })}
      />
      <JsonLd data={faqJsonLd(faqs)} />

      <Breadcrumb items={breadcrumbs} />
      <PageHero
        eyebrow="Lịch âm theo năm"
        title={`Lịch Âm ${year} — Năm ${info.canChi.label}`}
        subtitle={`Tết Nguyên Đán ${formatSolar(info.tet)}, mệnh ${info.napAm}, ${info.totalDays} ngày${info.leapMonth ? `, nhuận tháng ${info.leapMonth}` : ", không có tháng nhuận"}.`}
      >
        <div className="mt-5 flex flex-wrap gap-2">
          {[year - 1, year + 1].map((adjacent) => (
            <Link
              key={adjacent}
              href={`/lich-am/${adjacent}`}
              rel={isIndexableYear(adjacent, today.year) ? undefined : "nofollow"}
              className={buttonLinkClass("secondary")}
            >
              {adjacent < year ? "←" : ""} Lịch âm {adjacent} {adjacent > year ? "→" : ""}
            </Link>
          ))}
          {[year - 2, year + 2].map((adjacent) => (
            <Link
              key={adjacent}
              href={`/lich-am/${adjacent}`}
              rel={isIndexableYear(adjacent, today.year) ? undefined : "nofollow"}
              className={buttonLinkClass("ghost")}
            >
              {adjacent}
            </Link>
          ))}
        </div>
      </PageHero>

      <section aria-labelledby="year-months">
        <SectionHeading id="year-months">Bảng {info.months.length} tháng âm lịch năm {year}</SectionHeading>
        <div className="mt-5 overflow-x-auto rounded-2xl border border-line bg-surface">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="border-b border-line bg-ivory">
                <th scope="col" className="px-4 py-3 font-bold">Tháng âm</th>
                <th scope="col" className="px-4 py-3 font-bold">Mùng 1</th>
                <th scope="col" className="px-4 py-3 font-bold">Rằm (15)</th>
                <th scope="col" className="px-4 py-3 font-bold">Số ngày</th>
              </tr>
            </thead>
            <tbody>
              {info.months.map((month) => (
                <tr
                  key={`${month.month}-${month.leap ? "leap" : "normal"}`}
                  className="border-b border-line/60 last:border-0"
                >
                  <th scope="row" className="px-4 py-3 font-semibold">
                    Tháng {month.month}
                    {month.leap ? (
                      <Badge tone="gold">nhuận</Badge>
                    ) : null}
                  </th>
                  <td className="px-4 py-3">{formatSolar(month.firstSolar)}</td>
                  <td className="px-4 py-3">{formatSolar(month.fullMoonSolar)}</td>
                  <td className="px-4 py-3">
                    {month.days} ngày ({month.days === 30 ? "tháng đủ" : "tháng thiếu"})
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <MonthLinks year={year} className="mt-10" />

      <AdSlot slot="lich-am-year-after-table" variant="in-content" className="my-10" />

      <section aria-labelledby="year-stats" className="mt-10">
        <SectionHeading id="year-stats">Ngày tốt trong năm {year}</SectionHeading>
        <p className="mt-2 max-w-3xl leading-7 text-muted">
          Năm {year} có {goodCount} ngày hoàng đạo đạt từ 70 điểm trực ngày
          cho việc chung trên tổng số {info.totalDays} ngày. Đây là thống kê
          tham khảo theo lịch vạn niên.
        </p>
        {upcomingGood.length > 0 ? (
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {upcomingGood.map(({ detail, score }) => (
              <li key={formatSolar(detail.solar)}>
                <Card className="h-full p-5">
                  <p className="font-bold">
                    {detail.weekdayLabel}, {formatSolar(detail.solar)}
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    Âm lịch {detail.lunar.day}/{detail.lunar.month} · ngày{" "}
                    {detail.dayCanChi.label} · {detail.than.name} hoàng đạo · trực{" "}
                    {detail.truc} · {score} điểm
                  </p>
                </Card>
              </li>
            ))}
          </ul>
        ) : null}
        <p className="mt-4 text-sm">
          <Link href="/ngay-tot" className="font-semibold text-primary">
            Tra ngày tốt theo mục đích cụ thể →
          </Link>
        </p>
      </section>

      <RelatedTools currentPath={`/lich-am/${year}`} />
      <SeoContent
        title={`Năm ${year} ${info.canChi.label} có gì đặc biệt?`}
        intro={`Năm âm lịch ${year} bắt đầu bằng Tết Nguyên Đán ${formatSolar(info.tet)} và kéo dài ${info.totalDays} ngày${info.leapMonth ? ` với tháng ${info.leapMonth} nhuận` : ""}.`}
        blocks={[
          {
            heading: `Các mốc lễ âm lịch năm ${year}`,
            paragraphs: [
              `Rằm tháng Giêng, Giỗ Tổ Hùng Vương (10/3), Tết Đoan Ngọ (5/5), Vu Lan (15/7), Trung Thu (15/8) và Ông Táo về trời (23/12) đều xác định được từ bảng tháng phía trên: lấy ngày âm của lễ cộng với ngày mùng 1 của tháng tương ứng. Dùng công cụ Đổi Ngày Âm Dương để quy đổi chính xác từng mốc.`,
            ],
          },
          {
            heading: "Tháng đủ và tháng thiếu",
            paragraphs: [
              "Tháng âm lịch có 29 ngày gọi là tháng thiếu, 30 ngày gọi là tháng đủ, tùy khoảng cách giữa hai lần trăng non liên tiếp. Bảng tháng phía trên ghi rõ từng tháng của năm để bạn tránh hẹn ngày 30 vào tháng thiếu.",
            ],
          },
        ]}
      />
      <FaqSection faqs={faqs} />
      <Disclaimer />
    </>
  );
}
