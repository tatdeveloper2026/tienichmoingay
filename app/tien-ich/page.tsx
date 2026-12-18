import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/layout/AdSlot";
import { Breadcrumb, homeBreadcrumb } from "@/components/layout/Breadcrumb";
import { ChonTienIch, FaqSection, PageHero, SeoContent, SectionHeading, ToolCard } from "@/components/layout/Sections";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqJsonLd, webPageJsonLd } from "@/lib/seo/jsonld";
import { ROUTES, buildMetadata } from "@/lib/seo/site";
import { TOOLS } from "@/lib/seo/tools";
import { todayInVietnam } from "@/lib/calendar/lunar";
import { PUBLISHED_TOOL_PAGES } from "@/lib/ki-tu/pages";
import { kiTuToolInfo } from "@/lib/ki-tu/seo";

export const metadata: Metadata = buildMetadata(ROUTES.tienIch!);

const FAQS = [
  { question: "Các tiện ích trên Tiện Ích Mỗi Ngày có miễn phí không?", answer: "Có. Mọi công cụ lịch và ngày tháng đều miễn phí, không cần đăng ký tài khoản." },
  { question: "Dữ liệu lịch âm có chính xác không?", answer: "Ngày âm được tính bằng thuật toán thiên văn cho múi giờ Việt Nam (UTC+7), kiểm chứng với các mốc Tết và tháng nhuận đã biết, tra cứu được từ 1900 đến 2100." },
];

export default function TienIchPage() {
  const currentYear = todayInVietnam().year;
  return (
    <>
      <JsonLd data={webPageJsonLd({ path: "/tien-ich", name: ROUTES.tienIch!.title, description: ROUTES.tienIch!.description, breadcrumbs: homeBreadcrumb("Tiện Ích", "/tien-ich") })} />
      <JsonLd data={faqJsonLd(FAQS)} />
      <Breadcrumb items={homeBreadcrumb("Tiện Ích", "/tien-ich")} />
      <PageHero eyebrow="Công cụ hữu ích cho cuộc sống" title="Tiện Ích Lịch & Ngày Tháng" subtitle="Mười công cụ lịch và ngày tháng miễn phí. Chọn một công cụ bên dưới để bắt đầu." />
      <ChonTienIch className="mt-2" />
      <section aria-labelledby="ki-tu-dac-biet-heading" className="mt-14">
        <SectionHeading id="ki-tu-dac-biet-heading" eyebrow="Chữ đẹp & ký hiệu">Kí tự đặc biệt</SectionHeading>
        <p className="mt-2 max-w-3xl leading-7 text-muted">
          Tạo chữ kiểu và ký hiệu đẹp cho tên game, bio TikTok, Facebook. Gõ tên, chọn kiểu rồi copy 1 chạm.
        </p>
        <div className="mt-5 grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 [&>*]:h-full">
          {PUBLISHED_TOOL_PAGES.map((page) => (
            <ToolCard key={page.slug || "hub"} tool={kiTuToolInfo(page)} />
          ))}
        </div>
      </section>
      <AdSlot slot="tien-ich-after-tools" variant="in-content" className="mt-10" />
      <section aria-labelledby="url-index" className="mt-10">
        <SectionHeading id="url-index">Mục lục trang</SectionHeading>
        <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
          {[...TOOLS, { path: `/lich-am/${currentYear}`, name: `Lịch Âm ${currentYear}`, shortName: "", description: "", icon: "calendar", keywords: "" }, { path: "/gioi-thieu", name: "Giới thiệu", shortName: "", description: "", icon: "wrench", keywords: "" }, { path: "/lien-he", name: "Liên hệ", shortName: "", description: "", icon: "wrench", keywords: "" }].map((item) => (
            <li key={item.path}>
              <Link href={item.path} className="flex min-h-11 items-center justify-between gap-3 rounded-xl border border-line bg-surface px-4 py-2 font-semibold hover:border-gold hover:text-primary">
                <span>{item.name}</span>
                <span className="text-xs font-normal text-muted">{item.path}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <SeoContent title="Vì sao mỗi tiện ích là một trang riêng?" intro="Mỗi công cụ có địa chỉ riêng để bạn bookmark, chia sẻ và để công cụ tìm kiếm hiểu đúng nội dung từng trang." blocks={[{ heading: "Một lõi lịch duy nhất cho mọi công cụ", paragraphs: ["Tất cả tiện ích dùng chung một lõi tính lịch âm theo múi giờ Việt Nam, nên kết quả giữa các trang luôn nhất quán: ngày đổi ở công cụ này khớp với lịch tháng, ngày tốt và đếm ngược Tết ở công cụ khác."] }]} />
      <FaqSection faqs={FAQS} />
      <AdSlot slot="tien-ich-bottom" variant="bottom" className="mt-10" />
    </>
  );
}
