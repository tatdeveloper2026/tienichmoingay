import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb, homeBreadcrumb } from "@/components/layout/Breadcrumb";
import { Disclaimer, FaqSection, PageHero, RelatedTools, SectionHeading, SeoContent } from "@/components/layout/Sections";
import { JsonLd } from "@/components/seo/JsonLd";
import { Badge, Card, buttonLinkClass } from "@/components/ui/primitives";
import { NgayTotClusterLinks } from "@/features/ngay-tot/NgayTotClusterLinks";
import { ongTaoDays } from "@/lib/calendar/tet-2027";
import { faqJsonLd, webPageJsonLd } from "@/lib/seo/jsonld";
import { ROUTES, buildMetadata } from "@/lib/seo/site";
import { ONG_TAO_2027_FAQ, ONG_TAO_2027_SEO } from "@/lib/seo/tet-2027-content";

// Ngày + giờ tính sẵn, không đổi → tĩnh hoàn toàn.
export const revalidate = false;

const ROUTE = ROUTES.ongTao2027!;
export const metadata: Metadata = buildMetadata(ROUTE);

const OFFERINGS = [
  "Bộ mũ áo ông Công ông Táo (2 mũ đàn ông, 1 mũ đàn bà, áo, hia)",
  "Cá chép sống (thả sau lễ) hoặc cá chép giấy",
  "Hương, hoa tươi, trầu cau, nước, rượu",
  "Mâm cỗ mặn hoặc chay tùy vùng miền và gia đình",
];

export default function OngTao2027Page() {
  const days = ongTaoDays();
  const main = days.find((d) => d.main);
  const crumbs = homeBreadcrumb("Cúng ông Công ông Táo 2027", ROUTE.path);
  return (
    <>
      <JsonLd data={webPageJsonLd({ path: ROUTE.path, name: ROUTE.title, description: ROUTE.description, breadcrumbs: crumbs })} />
      <JsonLd data={faqJsonLd(ONG_TAO_2027_FAQ)} />
      <Breadcrumb items={crumbs} />
      <PageHero
        eyebrow="23 tháng Chạp năm Bính Ngọ"
        title="Cúng Ông Công Ông Táo 2027"
        subtitle={
          main
            ? `Ngày cúng chính: ${main.weekday.toLowerCase()} ${main.solarText} (23 tháng Chạp). Giờ hoàng đạo ban ngày: ${main.dayHours.join(", ")}.`
            : undefined
        }
      />

      <Card className="mt-6 p-5 sm:p-6">
        <h2 className="text-lg font-semibold">Giờ hoàng đạo các ngày cúng (20 → 23 tháng Chạp)</h2>
        <ul className="mt-4 space-y-3">
          {days.map((d) => (
            <li
              key={d.solarText}
              className={`rounded-xl border px-4 py-3 ${d.main ? "border-primary bg-primary/5" : "border-line bg-paper"}`}
            >
              <div className="flex flex-wrap items-center gap-2">
                <Link href={d.href} className="font-semibold text-primary hover:underline">
                  {d.weekday} {d.solarText}
                </Link>
                <span className="text-muted">· {d.lunarDay} tháng Chạp</span>
                {d.main ? <Badge tone="red">Ngày chính</Badge> : null}
                <Badge tone={d.verdict === "xấu" ? "neutral" : "gold"}>Ngày {d.verdict}</Badge>
              </div>
              <p className="mt-2 text-sm leading-6">
                <span className="font-semibold">Giờ đẹp ban ngày:</span> {d.dayHours.join(", ") || "không có"}
              </p>
              <p className="mt-1 text-xs text-muted">{d.reason}</p>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm leading-6 text-muted">
          Lễ ông Táo gắn với đúng ngày 23 tháng Chạp, nên ngày hắc đạo vẫn cúng được; chỉ cần chọn giờ hoàng đạo trong ngày. Dân gian thường cúng xong trước giữa trưa.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link href="/ngay-tot/thang-chap-2026" className={buttonLinkClass("primary")}>Ngày tốt tháng Chạp</Link>
          <Link href="/lich-nghi-tet-2027" className={buttonLinkClass("secondary")}>Lịch nghỉ Tết 2027</Link>
          <Link href="/dem-nguoc-tet" className={buttonLinkClass("secondary")}>Đếm ngược Tết</Link>
        </div>
      </Card>

      <section aria-labelledby="mam-cung" className="mt-12">
        <SectionHeading id="mam-cung">Mâm cúng ông Công ông Táo</SectionHeading>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {OFFERINGS.map((o) => (
            <li key={o} className="rounded-xl border border-line bg-paper px-4 py-3 leading-6">{o}</li>
          ))}
        </ul>
        <p className="mt-3 text-sm text-muted">
          Sau lễ, thả cá chép ở ao hồ nước sạch, thả nhẹ xuống nước, không ném cả túi nilon.
        </p>
      </section>

      <NgayTotClusterLinks />
      <RelatedTools currentPath={ROUTE.path} />
      <SeoContent title="Về lễ ông Công ông Táo" intro="Ý nghĩa và các mốc chuẩn bị Tết năm Đinh Mùi." blocks={ONG_TAO_2027_SEO} />
      <FaqSection faqs={ONG_TAO_2027_FAQ} />
      <Disclaimer />
    </>
  );
}
