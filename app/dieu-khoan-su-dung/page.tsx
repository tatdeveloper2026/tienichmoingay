import type { Metadata } from "next";
import { Breadcrumb, homeBreadcrumb } from "@/components/layout/Breadcrumb";
import { PageHero } from "@/components/layout/Sections";
import { JsonLd } from "@/components/seo/JsonLd";
import { webPageJsonLd } from "@/lib/seo/jsonld";
import { CONTACT_EMAIL, ROUTES, buildMetadata } from "@/lib/seo/site";

export const metadata: Metadata = buildMetadata(ROUTES.dieuKhoan!);

const SECTIONS: Array<[string, string[]]> = [
  ["1. Phạm vi áp dụng", [
    "Khi truy cập và sử dụng tienichmoingay.com, bạn đồng ý với các điều khoản dưới đây. Nếu không đồng ý, vui lòng ngừng sử dụng website.",
  ]],
  ["2. Tính chất thông tin", [
    "Ngày âm dương, Can Chi, tiết khí được tính bằng thuật toán lịch vạn niên Việt Nam (UTC+7) với độ chính xác cao trong khoảng 1900–2100. Tuy vậy, chúng tôi không đảm bảo tuyệt đối không có sai sót và khuyến nghị đối chiếu thêm với lịch chính thức cho các mốc quan trọng.",
    "Thông tin ngày tốt, giờ hoàng đạo, ngũ hành và phong thủy mang tính tham khảo văn hóa truyền thống, không phải kết luận khoa học, không phải tư vấn chuyên môn và không đảm bảo kết quả cho bất kỳ quyết định nào của bạn.",
  ]],
  ["3. Sử dụng hợp lệ", [
    "Bạn được sử dụng các công cụ miễn phí cho nhu cầu cá nhân. Không sử dụng website để phát tán nội dung vi phạm pháp luật, tấn công hệ thống, thu thập dữ liệu tự động với tần suất gây quá tải, hoặc mạo danh Tiện Ích Mỗi Ngày.",
  ]],
  ["4. Quảng cáo và liên kết bên ngoài", [
    "Website có thể hiển thị quảng cáo của bên thứ ba (như Google AdSense) và liên kết tới trang bên ngoài. Chúng tôi không chịu trách nhiệm về nội dung, sản phẩm hoặc chính sách của các bên đó.",
  ]],
  ["5. Giới hạn trách nhiệm", [
    "Trong phạm vi pháp luật cho phép, Tiện Ích Mỗi Ngày không chịu trách nhiệm cho thiệt hại phát sinh từ việc sử dụng hoặc không thể sử dụng website, bao gồm quyết định dựa trên thông tin ngày tốt tham khảo.",
  ]],
  ["6. Thay đổi điều khoản", [
    "Điều khoản có thể được cập nhật khi website thay đổi tính năng. Phiên bản mới nhất luôn đăng tại trang này; việc tiếp tục sử dụng website sau khi cập nhật đồng nghĩa bạn chấp nhận điều khoản mới.",
  ]],
];

export default function DieuKhoanPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd({ path: "/dieu-khoan-su-dung", name: ROUTES.dieuKhoan!.title, description: ROUTES.dieuKhoan!.description, breadcrumbs: homeBreadcrumb("Điều Khoản Sử Dụng", "/dieu-khoan-su-dung") })} />
      <Breadcrumb items={homeBreadcrumb("Điều Khoản Sử Dụng", "/dieu-khoan-su-dung")} />
      <PageHero eyebrow="Pháp lý" title="Điều Khoản Sử Dụng" subtitle="Quy định khi sử dụng các tiện ích tra cứu lịch của Tiện Ích Mỗi Ngày." />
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
          <h2 className="text-xl font-bold">7. Liên hệ</h2>
          <p className="mt-3 leading-7 text-muted">
            Mọi câu hỏi về điều khoản sử dụng, vui lòng gửi tới{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-primary">{CONTACT_EMAIL}</a>.
          </p>
        </section>
      </div>
    </>
  );
}
