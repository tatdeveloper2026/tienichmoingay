import type { Metadata } from "next";
import { Breadcrumb, homeBreadcrumb } from "@/components/layout/Breadcrumb";
import { PageHero } from "@/components/layout/Sections";
import { JsonLd } from "@/components/seo/JsonLd";
import { webPageJsonLd } from "@/lib/seo/jsonld";
import { CONTACT_EMAIL, ROUTES, buildMetadata } from "@/lib/seo/site";

export const metadata: Metadata = buildMetadata(ROUTES.chinhSachBaoMat!);

type Paragraph = string | { text: string; links: Array<{ href: string; label: string }> };

const SECTIONS: Array<[string, Paragraph[]]> = [
  ["1. Dữ liệu chúng tôi thu thập", [
    "Website không có tài khoản người dùng, không yêu cầu đăng ký hay đăng nhập và không lưu thông tin cá nhân của bạn trên máy chủ.",
    "Các công cụ (lịch âm, đổi ngày, xem ngày tốt, tính tuổi, đếm ngày…) tính toán từ ngày bạn nhập ngay trên trình duyệt hoặc trên máy chủ khi tải trang. Ngày bạn nhập không được lưu lại và không gắn với danh tính của bạn.",
    "Công cụ kí tự đặc biệt đổi kiểu chữ ngay trên trình duyệt của bạn: chữ bạn gõ không được gửi về máy chủ. Nếu bạn bấm lưu (dấu sao), danh sách tên đã lưu chỉ nằm trong bộ nhớ trình duyệt (localStorage) trên thiết bị của bạn; xóa dữ liệu trình duyệt là xóa danh sách này.",
    "Ngoài danh sách tên đã lưu nói trên, website không dùng localStorage, không đặt cookie riêng và không cài công cụ phân tích hành vi theo từng người dùng (như Google Analytics). Để biết số lượt xem trang, website dùng Cloudflare Web Analytics — xem mục 3.",
  ]],
  ["2. Form liên hệ", [
    `Form liên hệ không gửi dữ liệu về máy chủ của chúng tôi: khi bạn bấm gửi, nội dung được chuyển sang ứng dụng email trên thiết bị của bạn. Chúng tôi chỉ nhận được thông tin (tên, email, nội dung) khi bạn chủ động gửi email tới ${CONTACT_EMAIL}, và chỉ dùng thông tin đó để trả lời bạn.`,
  ]],
  ["3. Lưu trữ, nhật ký kỹ thuật và thống kê truy cập", [
    "Website được lưu trữ và phân phối qua Cloudflare. Như mọi dịch vụ lưu trữ, Cloudflare tự động ghi nhật ký truy cập tiêu chuẩn (địa chỉ IP, loại trình duyệt, trang đã xem, thời điểm truy cập) để vận hành, chống tấn công và thống kê lưu lượng tổng hợp. Chúng tôi không dùng nhật ký này để xác định danh tính cá nhân; thời gian lưu theo chính sách của Cloudflare. Cloudflare cũng có thể đặt cookie kỹ thuật ngắn hạn để phát hiện truy cập tự động (bot); cookie này không dùng cho quảng cáo.",
    "Website dùng Cloudflare Web Analytics để thống kê lượt truy cập tổng hợp. Đây là công cụ đề cao quyền riêng tư: không đặt cookie, không dùng localStorage, không lấy \"dấu vân tay\" thiết bị (fingerprinting) và không theo dõi bạn qua các website khác. Số liệu chỉ ở dạng tổng hợp như đường dẫn trang đã xem, trang giới thiệu (referrer), loại trình duyệt, hệ điều hành và quốc gia.",
    {
      text: "Tìm hiểu về Cloudflare Web Analytics:",
      links: [{ href: "https://www.cloudflare.com/web-analytics/", label: "cloudflare.com/web-analytics" }],
    },
    {
      text: "Chính sách quyền riêng tư của Cloudflare:",
      links: [{ href: "https://www.cloudflare.com/privacypolicy/", label: "cloudflare.com/privacypolicy" }],
    },
  ]],
  ["4. Quảng cáo và cookie của bên thứ ba", [
    "Trang có thể hiển thị quảng cáo Google AdSense. Khi đó, các nhà cung cấp bên thứ ba, bao gồm Google, sử dụng cookie để phân phát quảng cáo dựa trên những lần bạn truy cập trước đây vào website này hoặc các website khác.",
    "Việc Google sử dụng cookie quảng cáo cho phép Google và các đối tác phân phát quảng cáo cho bạn dựa trên lượt truy cập của bạn vào website này và/hoặc các website khác trên Internet.",
    {
      text: "Tìm hiểu cách Google sử dụng dữ liệu khi bạn dùng website của đối tác:",
      links: [{ href: "https://policies.google.com/technologies/partner-sites", label: "policies.google.com/technologies/partner-sites" }],
    },
    {
      text: "Bạn có thể tắt quảng cáo được cá nhân hóa trong Cài đặt quảng cáo của Google, hoặc tắt cookie của các nhà cung cấp bên thứ ba khác dùng cho quảng cáo cá nhân hóa tại aboutads.info:",
      links: [
        { href: "https://adssettings.google.com", label: "adssettings.google.com" },
        { href: "https://www.aboutads.info", label: "www.aboutads.info" },
      ],
    },
    "Bạn cũng có thể chặn hoặc xóa cookie trong cài đặt trình duyệt. Việc này không ảnh hưởng đến chức năng tra cứu lịch.",
    "Với người dùng tại Khu vực Kinh tế châu Âu, Vương quốc Anh và Thụy Sĩ, quảng cáo cá nhân hóa chỉ được bật sau khi website có nền tảng quản lý đồng ý (CMP) được Google chứng nhận và bạn đồng ý.",
  ]],
  ["5. Quyền của bạn", [
    "Bạn có quyền yêu cầu biết, sửa hoặc xóa thông tin cá nhân mà bạn đã chủ động gửi cho chúng tôi qua email, bằng cách liên hệ địa chỉ ở cuối trang này.",
  ]],
  ["6. Thay đổi chính sách", [
    "Chính sách này được cập nhật khi website bổ sung tính năng hoặc đối tác mới (ví dụ công cụ phân tích hoặc quảng cáo khác). Phiên bản mới nhất luôn đăng tại trang này kèm ngày cập nhật.",
  ]],
];

function renderParagraph(paragraph: Paragraph) {
  if (typeof paragraph === "string") {
    return <p key={paragraph.slice(0, 40)}>{paragraph}</p>;
  }
  return (
    <p key={paragraph.text.slice(0, 40)}>
      {paragraph.text}{" "}
      {paragraph.links.map((link, index) => (
        <span key={link.href}>
          {index > 0 ? " · " : null}
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold break-words text-primary"
          >
            {link.label}
          </a>
        </span>
      ))}
    </p>
  );
}

export default function ChinhSachBaoMatPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd({ path: "/chinh-sach-bao-mat", name: ROUTES.chinhSachBaoMat!.title, description: ROUTES.chinhSachBaoMat!.description, breadcrumbs: homeBreadcrumb("Chính Sách Bảo Mật", "/chinh-sach-bao-mat") })} />
      <Breadcrumb items={homeBreadcrumb("Chính Sách Bảo Mật", "/chinh-sach-bao-mat")} />
      <PageHero eyebrow="Pháp lý" title="Chính Sách Bảo Mật" subtitle="Cách tienichmoingay.com xử lý dữ liệu, cookie và quảng cáo." />
      <p className="mb-8 text-sm text-muted">Cập nhật lần cuối: 18/12/2026</p>
      <div className="max-w-3xl space-y-8">
        {SECTIONS.map(([heading, paragraphs]) => (
          <section key={heading}>
            <h2 className="text-xl font-bold">{heading}</h2>
            <div className="mt-3 space-y-3 leading-7 text-muted">
              {paragraphs.map(renderParagraph)}
            </div>
          </section>
        ))}
        <section>
          <h2 className="text-xl font-bold">7. Liên hệ</h2>
          <p className="mt-3 leading-7 text-muted">
            Mọi câu hỏi về chính sách bảo mật, vui lòng gửi tới{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-primary">{CONTACT_EMAIL}</a>.
          </p>
        </section>
      </div>
    </>
  );
}
