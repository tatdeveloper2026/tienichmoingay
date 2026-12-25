import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb, homeBreadcrumb } from "@/components/layout/Breadcrumb";
import { Disclaimer, FaqSection, PageHero, RelatedTools, SectionHeading, SeoContent } from "@/components/layout/Sections";
import { JsonLd } from "@/components/seo/JsonLd";
import { Badge, Card, buttonLinkClass } from "@/components/ui/primitives";
import { NgayTotClusterLinks } from "@/features/ngay-tot/NgayTotClusterLinks";
import {
  TET_2027_NOTICE,
  TET_2027_SOURCES,
  otherHolidays2027,
  solarWithWeekday,
  tet2027HolidayRows,
} from "@/lib/calendar/tet-2027";
import { faqJsonLd, webPageJsonLd } from "@/lib/seo/jsonld";
import { ROUTES, buildMetadata } from "@/lib/seo/site";
import { LICH_NGHI_TET_2027_FAQ, LICH_NGHI_TET_2027_SEO } from "@/lib/seo/tet-2027-content";

// Dữ liệu cố định (thông báo Bộ Nội vụ + lịch tính sẵn) → tĩnh hoàn toàn.
export const revalidate = false;

const ROUTE = ROUTES.lichNghiTet2027!;
export const metadata: Metadata = buildMetadata(ROUTE);

export default function LichNghiTet2027Page() {
  const rows = tet2027HolidayRows();
  const others = otherHolidays2027();
  const crumbs = homeBreadcrumb("Lịch nghỉ Tết 2027", ROUTE.path);
  return (
    <>
      <JsonLd data={webPageJsonLd({ path: ROUTE.path, name: ROUTE.title, description: ROUTE.description, breadcrumbs: crumbs })} />
      <JsonLd data={faqJsonLd(LICH_NGHI_TET_2027_FAQ)} />
      <Breadcrumb items={crumbs} />
      <PageHero
        eyebrow="Tết Đinh Mùi 2027"
        title="Lịch Nghỉ Tết 2027"
        subtitle={`Công chức, viên chức nghỉ 7 ngày liên tục: ${solarWithWeekday(TET_2027_NOTICE.start).toLowerCase()} đến hết ${solarWithWeekday(TET_2027_NOTICE.end).toLowerCase()} (28 tháng Chạp – mùng 5 Tết). Đi làm lại ${solarWithWeekday(TET_2027_NOTICE.backToWork).toLowerCase()}.`}
      />

      <Card className="mt-6 p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="red">7 ngày</Badge>
          <Badge>5 ngày Tết + 2 ngày nghỉ bù</Badge>
          <Badge tone="neutral">Thông báo {TET_2027_NOTICE.number}</Badge>
        </div>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[20rem] text-left text-sm">
            <thead className="text-muted">
              <tr className="border-b border-line">
                <th className="py-2 pr-3 font-semibold">Dương lịch</th>
                <th className="py-2 pr-3 font-semibold">Âm lịch</th>
                <th className="py-2 font-semibold">Ghi chú</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.solarText} className="border-b border-line/70 align-top">
                  <td className="py-2.5 pr-3">
                    <Link href={r.href} className="font-semibold text-primary hover:underline">
                      {r.weekday} {r.solarText}
                    </Link>
                  </td>
                  <td className="py-2.5 pr-3">{r.lunarText}</td>
                  <td className="py-2.5 text-muted">{r.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-muted">
          Bấm vào từng ngày để xem ngày tốt xấu, giờ hoàng đạo và việc nên làm.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link href="/dem-nguoc-tet" className={buttonLinkClass("primary")}>Đếm ngược Tết</Link>
          <Link href="/ngay-tot/xuat-hanh-tet-2027" className={buttonLinkClass("secondary")}>Xuất hành đầu năm 2027</Link>
          <Link href="/nam-2027-la-nam-con-gi" className={buttonLinkClass("secondary")}>Năm 2027 là năm con gì?</Link>
        </div>
      </Card>

      <section aria-labelledby="doi-tuong" className="mt-12">
        <SectionHeading id="doi-tuong">Lịch nghỉ theo từng đối tượng</SectionHeading>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <Card className="p-5">
            <h3 className="font-semibold">Công chức, viên chức</h3>
            <p className="mt-2 text-sm leading-6 text-muted">
              Nghỉ 7 ngày, từ 04/02 đến hết 10/02/2027 theo thông báo của Bộ Nội vụ. Cơ quan làm việc liên tục thì bố trí trực theo quy định.
            </p>
          </Card>
          <Card className="p-5">
            <h3 className="font-semibold">Người lao động doanh nghiệp</h3>
            <p className="mt-2 text-sm leading-6 text-muted">
              Ít nhất 5 ngày Tết có lương, cộng ngày nghỉ bù nếu trùng ngày nghỉ hằng tuần. Doanh nghiệp chọn lịch cụ thể và báo trước ít nhất 30 ngày.
            </p>
          </Card>
          <Card className="p-5">
            <h3 className="font-semibold">Học sinh</h3>
            <p className="mt-2 text-sm leading-6 text-muted">
              Do từng tỉnh, thành quyết định trong kế hoạch năm học. Xem thông báo của Sở Giáo dục và Đào tạo hoặc nhà trường.
            </p>
          </Card>
        </div>
      </section>

      <section aria-labelledby="le-khac" className="mt-12">
        <SectionHeading id="le-khac">Các ngày lễ khác năm 2027</SectionHeading>
        <ul className="mt-4 space-y-2">
          {others.map((o) => (
            <li key={o.name} className="rounded-xl border border-line bg-paper px-4 py-3">
              <span className="font-semibold">{o.name}:</span> <span className="text-muted">{o.text}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm text-muted">
          Ngày nghỉ bù của từng dịp lễ theo thông báo riêng của cơ quan có thẩm quyền.{" "}
          <Link href="/lich-ngay-le-viet-nam" className="text-primary hover:underline">Xem lịch ngày lễ Việt Nam</Link>.
        </p>
      </section>

      <NgayTotClusterLinks />
      <RelatedTools currentPath={ROUTE.path} />
      <SeoContent title="Về lịch nghỉ Tết 2027" intro="Lịch nghỉ, căn cứ pháp lý và cách xếp lịch về quê." blocks={LICH_NGHI_TET_2027_SEO} />
      <FaqSection faqs={LICH_NGHI_TET_2027_FAQ} />

      <section aria-labelledby="nguon" className="mt-12">
        <SectionHeading id="nguon">Nguồn</SectionHeading>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted">
          {TET_2027_SOURCES.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noopener" className="text-primary hover:underline">{s.name}</a>{" "}
              (đưa tin thông báo {TET_2027_NOTICE.number} ngày {TET_2027_NOTICE.date})
            </li>
          ))}
        </ul>
        <p className="mt-2 text-sm text-muted">
          Ngày âm lịch và thứ trong tuần do trang này tự tính. Khi cần dùng cho việc chính thức, hãy đối chiếu văn bản gốc của Bộ Nội vụ.
        </p>
      </section>
      <Disclaimer />
    </>
  );
}
