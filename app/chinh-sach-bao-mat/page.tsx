import type { Metadata } from "next";
import { Breadcrumb, homeBreadcrumb } from "@/components/layout/Breadcrumb";
import { PageHero } from "@/components/layout/Sections";
import { JsonLd } from "@/components/seo/JsonLd";
import { webPageJsonLd } from "@/lib/seo/jsonld";
import { CONTACT_EMAIL, ROUTES, buildMetadata } from "@/lib/seo/site";

export const metadata: Metadata = buildMetadata(ROUTES.chinhSachBaoMat!);

const SECTIONS: Array<[string, string[]]> = [
  ["1. Dữ liệu chúng tôi thu thập", [
    "Website không yêu cầu đăng ký tài khoản và không lưu thông tin cá nhân của bạn trên máy chủ. Các công cụ lịch hoạt động ngay trên trình duyệt hoặc tính toán từ ngày bạn nhập, không gắn với danh tính.",
    "Form liên hệ không gửi dữ liệu về máy chủ của chúng tôi: nội dung được chuyển sang ứng dụng email của chính bạn. Chúng tôi chỉ nhận được thông tin khi bạn chủ động gửi email.",
  ]],
  ["2. Cookie và quảng cáo", [
    "Khi tích hợp Google AdSense và công cụ phân tích, các đối tác này có thể đặt cookie để đo lường lưu lượng và hiển thị quảng cáo, bao gồm quảng cáo cá nhân hóa dựa trên lịch sử duyệt web của bạn theo chính sách của Google.",
    "Bạn có thể tắt quảng cáo cá nhân hóa trong cài đặt quảng cáo của Google, hoặc chặn cookie trong trình duyệt. Việc chặn cookie không ảnh hưởng chức năng tra cứu lịch.",
    "Nếu website phục vụ người dùng tại Khu vực Kinh tế châu Âu, Vương quốc Anh hoặc Thụy Sĩ, chúng tôi sẽ triển khai nền tảng quản lý đồng ý (CMP) được Google chứng nhận trước khi bật quảng cáo cá nhân hóa cho các khu vực đó.",
  ]],
  ["3. Dữ liệu kỹ thuật", [
    "Máy chủ lưu trữ có thể ghi nhật ký truy cập tiêu chuẩn (địa chỉ IP, loại trình duyệt, trang đã xem) để vận hành và bảo mật website. Nhật ký này không được dùng để xác định danh tính cá nhân và được lưu trong thời gian giới hạn theo chính sách của nhà cung cấp hosting.",
  ]],
  ["4. Quyền của bạn", [
    "Bạn có quyền yêu cầu biết, sửa hoặc xóa thông tin cá nhân mà bạn đã chủ động gửi cho chúng tôi qua email, bằng cách liên hệ địa chỉ ở cuối trang này.",
  ]],
  ["5. Thay đổi chính sách", [
    "Chính sách này có thể được cập nhật khi website bổ sung tính năng hoặc đối tác mới. Phiên bản mới nhất luôn đăng tại trang này kèm ngày cập nhật.",
  ]],
];

export default function ChinhSachBaoMatPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd({ path: "/chinh-sach-bao-mat", name: ROUTES.chinhSachBaoMat!.title, description: ROUTES.chinhSachBaoMat!.description, breadcrumbs: homeBreadcrumb("Chính Sách Bảo Mật", "/chinh-sach-bao-mat") })} />
      <Breadcrumb items={homeBreadcrumb("Chính Sách Bảo Mật", "/chinh-sach-bao-mat")} />
      <PageHero eyebrow="Pháp lý" title="Chính Sách Bảo Mật" subtitle="Cách tienichmoingay.com xử lý dữ liệu, cookie và quảng cáo." />
      <p className="mb-8 text-sm text-muted">Cập nhật lần cuối: 16/12/2026</p>
      <div className="max-w-3xl space-y-8">
        {SECTIONS.map(([heading, paragraphs]) => (
          <section key={heading}>
            <h2 className="text-xl font-bold">{heading}</h2>
            <div className="mt-3 space-y-3 leading-7 text-muted">
              {paragraphs.map((paragraph) => <p key={paragraph.slice(0, 40)}>{paragraph}</p>)}
            </div>
          </section>
        ))}
        <section>
          <h2 className="text-xl font-bold">6. Liên hệ</h2>
          <p className="mt-3 leading-7 text-muted">
            Mọi câu hỏi về chính sách bảo mật, vui lòng gửi tới{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-primary">{CONTACT_EMAIL}</a>.
          </p>
        </section>
      </div>
    </>
  );
}
