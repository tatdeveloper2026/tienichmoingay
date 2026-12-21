import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Disclaimer, FaqSection, PageHero, RelatedTools, SectionHeading, SeoContent } from "@/components/layout/Sections";
import { JsonLd } from "@/components/seo/JsonLd";
import { Badge, Card, buttonLinkClass } from "@/components/ui/primitives";
import { NgayTotClusterLinks } from "@/features/ngay-tot/NgayTotClusterLinks";
import { yearCanChi } from "@/lib/calendar/canchi";
import { PURPOSE_LABELS } from "@/lib/calendar/detail";
import { formatSolar } from "@/lib/calendar/format";
import { monthPath } from "@/lib/calendar/month-view";
import {
  NGAY_TOT_PAGES,
  type DayRow,
  type NgayTotPageConfig,
  dayRow,
  getNgayTotPage,
  lunarRangeDays,
  ngayTotPagePath,
  purposeYear,
  resolveLunarEnd,
} from "@/lib/calendar/ngay-tot-pages";
import type { DayDetail } from "@/lib/calendar/types";
import { faqJsonLd, webPageJsonLd } from "@/lib/seo/jsonld";
import { NGAY_TOT_PAGE_CONTENT } from "@/lib/seo/ngay-tot-pages-content";
import { buildMetadata } from "@/lib/seo/site";

// Dữ liệu lịch cố định → dựng sẵn lúc build, không dựng lại (tiết kiệm CPU + KV), slug lạ 404.
export const dynamicParams = false;
export const revalidate = false;

export function generateStaticParams(): Array<{ slug: string }> {
  return NGAY_TOT_PAGES.map((p) => ({ slug: p.slug }));
}

async function loadPage(params: Promise<{ slug: string }>): Promise<NgayTotPageConfig> {
  const { slug } = await params;
  const page = getNgayTotPage(slug);
  if (!page) notFound();
  return page;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const page = await loadPage(params);
  return buildMetadata({
    path: ngayTotPagePath(page.slug),
    title: page.title,
    description: page.description,
    lastModified: page.lastModified,
    inSitemap: true,
    priority: 0.7,
    changeFrequency: "monthly",
  });
}

const lunarShort = (d: DayDetail) => `${d.lunar.day}/${d.lunar.month === 12 ? "Chạp" : d.lunar.month === 1 ? "Giêng" : d.lunar.month}`;
const lunarDayName = (d: DayDetail) =>
  d.lunar.month === 1 && d.lunar.day <= 10 ? `Mùng ${d.lunar.day} Tết` : `${d.lunar.day} tháng ${d.lunar.month === 12 ? "Chạp" : d.lunar.month === 1 ? "Giêng" : d.lunar.month}`;
const hoursText = (d: DayDetail) => d.hoangDaoHours.map((h) => `${h.chi} (${h.range})`).join(", ");
const isWeekend = (d: DayDetail) => d.weekday === 0 || d.weekday === 6;

const VERDICT_LABEL: Record<DayRow["verdict"], string> = { tot: "Tốt", "binh-thuong": "Bình thường", xau: "Xấu" };
const VERDICT_TONE = { tot: "gold", "binh-thuong": "neutral", xau: "red" } as const;

function DayCard({ row, showDirections }: { row: DayRow; showDirections: boolean }) {
  const d = row.detail;
  return (
    <Card className="h-full p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-bold">{lunarDayName(d)}</p>
          <p className="text-sm text-muted">
            {d.weekdayLabel}, {formatSolar(d.solar)}
          </p>
        </div>
        <Badge tone={VERDICT_TONE[row.verdict]}>{VERDICT_LABEL[row.verdict]}</Badge>
      </div>
      <p className="mt-2 text-sm">
        Ngày {d.dayCanChi.label} · {d.than.name} ({d.than.hoangDao ? "hoàng đạo" : "hắc đạo"}) · trực {d.truc}
      </p>
      {row.goodFor.length ? (
        <p className="mt-1 text-sm">
          <span className="font-semibold text-jade">Hợp:</span> {row.goodFor.join(", ")}
        </p>
      ) : null}
      {showDirections ? (
        <p className="mt-1 text-sm">
          <span className="font-semibold">Hướng:</span> Hỷ Thần {row.hyThan} · Tài Thần {row.taiThan}
        </p>
      ) : null}
      <p className="mt-1 text-sm text-muted">Giờ hoàng đạo: {hoursText(d)}</p>
      {row.flags.length ? (
        <p className="mt-2 flex flex-wrap gap-1.5">
          {row.flags.map((f) => (
            <Badge key={f} tone="red">
              {f}
            </Badge>
          ))}
        </p>
      ) : null}
    </Card>
  );
}

function LunarRangeView({ page }: { page: Extract<NgayTotPageConfig, { kind: "lunar-range" }> }) {
  const rows = lunarRangeDays(page.from, resolveLunarEnd(page.to)).map(dayRow);
  const good = rows.filter((r) => r.verdict === "tot");
  const goodClean = good.filter((r) => r.flags.length === 0);
  const xuatHanh = page.slug.startsWith("xuat-hanh");
  const first = rows[0]!.detail;
  const last = rows.at(-1)!.detail;
  const content = NGAY_TOT_PAGE_CONTENT[page.slug]!;
  const yearLabel = yearCanChi(first.lunar.year).label;

  const faqs = [
    {
      question: xuatHanh
        ? `Xuất hành Tết ${yearLabel} ngày nào tốt?`
        : `Tháng Chạp năm ${yearLabel} có những ngày nào tốt?`,
      answer: `Trong ${rows.length} ngày từ ${formatSolar(first.solar)} đến ${formatSolar(last.solar)}, có ${good.length} ngày tốt (hoàng đạo, trực từ 70 điểm): ${good.map((r) => `${lunarDayName(r.detail)} (${formatSolar(r.detail.solar)})`).join(", ")}.${goodClean.length < good.length ? ` Không vướng Tam Nương, Nguyệt Kỵ: ${goodClean.map((r) => lunarDayName(r.detail)).join(", ")}.` : ""}`,
    },
    ...rows
      .filter((r) => (xuatHanh ? r.detail.lunar.day <= 3 : [23, 24, 28, last.lunar.day].includes(r.detail.lunar.day)))
      .map((r) => ({
        question: `${lunarDayName(r.detail)} năm ${yearLabel} có tốt không?`,
        answer: `${lunarDayName(r.detail)} là ${r.detail.weekdayLabel} ${formatSolar(r.detail.solar)}, ngày ${r.detail.dayCanChi.label}, ${r.detail.than.name} ${r.detail.than.hoangDao ? "hoàng đạo" : "hắc đạo"}, trực ${r.detail.truc} → ${VERDICT_LABEL[r.verdict].toLowerCase()}${r.goodFor.length ? `, hợp ${r.goodFor.join(", ").toLowerCase()}` : ""}${r.flags.length ? `; trùng ${r.flags.join(", ")}` : ""}. Giờ hoàng đạo: ${hoursText(r.detail)}.`,
      })),
  ];

  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <section aria-labelledby="summary">
        <SectionHeading id="summary">Tóm tắt nhanh</SectionHeading>
        <ul className="mt-4 max-w-3xl list-disc space-y-1.5 pl-5 leading-7">
          <li>
            {rows.length} ngày, từ {first.weekdayLabel} {formatSolar(first.solar)} đến {last.weekdayLabel}{" "}
            {formatSolar(last.solar)}.
          </li>
          <li>
            <strong>{good.length} ngày tốt:</strong>{" "}
            {good.map((r) => `${lunarDayName(r.detail)} (${formatSolar(r.detail.solar).slice(0, 5)})`).join(", ")}.
          </li>
          {goodClean.length < good.length ? (
            <li>
              Tốt và không vướng Tam Nương, Nguyệt Kỵ:{" "}
              {goodClean.map((r) => `${lunarDayName(r.detail)} (${formatSolar(r.detail.solar).slice(0, 5)})`).join(", ")}.
            </li>
          ) : null}
        </ul>
      </section>
      <section aria-labelledby="day-table" className="mt-12">
        <SectionHeading id="day-table">{xuatHanh ? "Xuất hành từng ngày" : "Xem từng ngày tháng Chạp"}</SectionHeading>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {rows.map((row) => (
            <li key={formatSolar(row.detail.solar)}>
              <DayCard row={row} showDirections={xuatHanh} />
            </li>
          ))}
        </ul>
      </section>
      <SeoContent title="Cần biết khi chọn ngày" intro={content.intro} blocks={content.blocks} />
      <FaqSection faqs={faqs} />
    </>
  );
}

function PurposeYearView({ page }: { page: Extract<NgayTotPageConfig, { kind: "purpose-year" }> }) {
  const months = purposeYear(page.purpose, page.year);
  const total = months.reduce((n, m) => n + m.days.length, 0);
  const totalBest = months.reduce((n, m) => n + m.best.length, 0);
  const label = PURPOSE_LABELS[page.purpose].toLowerCase();
  const content = NGAY_TOT_PAGE_CONTENT[page.slug]!;
  const weekendBest = months.flatMap((m) => m.best).filter((d) => isWeekend(d.detail));

  const faqs = [
    {
      question: `Năm ${page.year} có bao nhiêu ngày tốt ${label}?`,
      answer: `Theo lịch vạn niên, năm ${page.year} có ${total} ngày hoàng đạo có trực hợp ${label} (từ 70 điểm). Bỏ các ngày vướng Tam Nương, Nguyệt Kỵ${page.purpose === "cuoi-hoi" ? " và tháng 7 âm lịch" : ""} còn ${totalBest} ngày.`,
    },
    ...months.slice(0, 4).map((m) => ({
      question: `Ngày tốt ${label} tháng ${m.month}/${m.year}?`,
      answer: m.days.length
        ? `Tháng ${m.month}/${m.year} có ${m.days.length} ngày: ${m.days.map((d) => `${d.detail.weekdayLabel} ${formatSolar(d.detail.solar).slice(0, 5)}${d.flags.length ? ` (${d.flags.join(", ")})` : ""}`).join("; ")}.`
        : `Tháng ${m.month}/${m.year} không có ngày đạt chuẩn.`,
    })),
    {
      question: `Ngày tốt ${label} ${page.year} rơi vào cuối tuần?`,
      answer: weekendBest.length
        ? `Các ngày tốt không vướng ngày kiêng và rơi vào thứ Bảy, Chủ nhật: ${weekendBest.map((d) => `${d.detail.weekdayLabel} ${formatSolar(d.detail.solar)}`).join(", ")}.`
        : "Không có ngày nào vừa tốt vừa rơi vào cuối tuần.",
    },
  ];

  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <section aria-labelledby="summary">
        <SectionHeading id="summary">Tóm tắt năm {page.year}</SectionHeading>
        <p className="mt-3 max-w-3xl leading-7 text-muted">
          Có <strong className="text-ink">{total} ngày</strong> tốt cho {label}, trong đó{" "}
          <strong className="text-ink">{totalBest} ngày</strong> không vướng Tam Nương, Nguyệt Kỵ
          {page.purpose === "cuoi-hoi" ? ", tháng 7 âm lịch" : ""} và {weekendBest.length} ngày trong số đó rơi vào cuối tuần.
          Ngày có dấu đỏ là ngày vướng lệ kiêng — vẫn liệt kê để bạn tự cân nhắc.
        </p>
        <nav aria-label="Chọn tháng" className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-6 lg:grid-cols-12">
          {months.map((m) => (
            <a key={m.month} href={`#thang-${m.month}`} className={`${buttonLinkClass("secondary")} whitespace-nowrap`}>
              T{m.month}
            </a>
          ))}
        </nav>
      </section>
      {months.map((m) => (
        <section key={m.month} id={`thang-${m.month}`} aria-labelledby={`h-thang-${m.month}`} className="mt-12 scroll-mt-20">
          <SectionHeading id={`h-thang-${m.month}`}>
            Tháng {m.month}/{m.year} — {m.days.length} ngày
          </SectionHeading>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {m.days.map((d) => (
              <li key={formatSolar(d.detail.solar)}>
                <Card className="h-full p-4">
                  <div className="flex items-start justify-between gap-3">
                    <p className="font-bold">
                      {d.detail.weekdayLabel}, {formatSolar(d.detail.solar)}
                    </p>
                    <Badge tone={d.flags.length ? "neutral" : "gold"}>{d.score} điểm</Badge>
                  </div>
                  <p className="mt-1 text-sm text-muted">
                    Âm lịch {lunarShort(d.detail)} · {d.detail.dayCanChi.label} · {d.detail.than.name} · trực {d.detail.truc}
                  </p>
                  <p className="mt-1 text-sm text-muted">Giờ tốt: {hoursText(d.detail)}</p>
                  {d.flags.length || isWeekend(d.detail) ? (
                    <p className="mt-2 flex flex-wrap gap-1.5">
                      {isWeekend(d.detail) ? <Badge tone="gold">Cuối tuần</Badge> : null}
                      {d.flags.map((f) => (
                        <Badge key={f} tone="red">
                          {f}
                        </Badge>
                      ))}
                    </p>
                  ) : null}
                </Card>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm">
            <Link href={monthPath(m.month, m.year)} className="font-semibold text-primary">
              Lịch âm tháng {m.month}/{m.year} đầy đủ →
            </Link>
          </p>
        </section>
      ))}
      <SeoContent title="Cần biết khi chọn ngày" intro={content.intro} blocks={content.blocks} />
      <FaqSection faqs={faqs} />
    </>
  );
}

export default async function NgayTotClusterPage({ params }: { params: Promise<{ slug: string }> }) {
  const page = await loadPage(params);
  const path = ngayTotPagePath(page.slug);
  const breadcrumbs = [
    { name: "Trang chủ", path: "/" },
    { name: "Ngày Tốt", path: "/ngay-tot" },
    { name: page.h1, path },
  ];
  return (
    <>
      <JsonLd data={webPageJsonLd({ path, name: page.h1, description: page.description, breadcrumbs })} />
      <Breadcrumb items={breadcrumbs} />
      <PageHero eyebrow={page.eyebrow} title={page.h1} subtitle={page.description}>
        <div className="mt-5 flex flex-wrap gap-2">
          <Link href="/ngay-tot" className={buttonLinkClass("secondary")}>
            Tra ngày tốt theo mục đích
          </Link>
          <Link href="/dem-nguoc-tet" className={buttonLinkClass("ghost")}>
            Đếm ngược Tết
          </Link>
        </div>
      </PageHero>
      {page.kind === "lunar-range" ? <LunarRangeView page={page} /> : <PurposeYearView page={page} />}
      <NgayTotClusterLinks current={page.slug} />
      <RelatedTools currentPath="/ngay-tot" />
      <Disclaimer />
    </>
  );
}
