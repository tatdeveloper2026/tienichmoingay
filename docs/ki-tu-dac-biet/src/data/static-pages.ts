/** Nội dung trang tĩnh (giới thiệu, pháp lý) — cần cho AdSense. Viết thật, không hứa điều không đúng. */
import { SITE } from "@/lib/site-config";

export interface StaticPageContent {
  path: string;
  title: string;
  metaTitle: string;
  description: string;
  sections: { heading?: string; paragraphs: string[] }[];
}

export const STATIC_CONTENT: Record<string, StaticPageContent> = {
  "/gioi-thieu": {
    path: "/gioi-thieu",
    title: "Giới thiệu",
    metaTitle: `Giới thiệu ${SITE.name}`,
    description: `${SITE.name} là bộ công cụ nhỏ, miễn phí giúp người Việt làm nhanh những việc hằng ngày như tạo kí tự đặc biệt, tên game đẹp.`,
    sections: [
      {
        paragraphs: [
          `${SITE.name} là bộ công cụ nhỏ, miễn phí cho những việc hằng ngày của người Việt. Công cụ đầu tiên là tạo kí tự đặc biệt và tên game đẹp: gõ tên, chọn kiểu, bấm copy.`,
          "Mọi công cụ chạy ngay trên trình duyệt, không cần tải ứng dụng và không cần tạo tài khoản.",
        ],
      },
      {
        heading: "Chúng tôi làm việc thế nào",
        paragraphs: [
          "Mỗi trang tập trung giải quyết một nhu cầu cụ thể. Ký hiệu có thể hiện khác nhau tuỳ game và điện thoại, nên hãy dán thử trước khi xác nhận.",
          `Nếu bạn thấy lỗi hoặc muốn có thêm công cụ, hãy gửi email tới ${SITE.email}.`,
        ],
      },
    ],
  },
  "/bao-mat": {
    path: "/bao-mat",
    title: "Chính sách bảo mật",
    metaTitle: `Chính sách bảo mật | ${SITE.name}`,
    description: `Cách ${SITE.name} xử lý dữ liệu: không có tài khoản, tên yêu thích chỉ lưu trên thiết bị của bạn, quảng cáo và cookie bên thứ ba.`,
    sections: [
      {
        heading: "Dữ liệu bạn nhập",
        paragraphs: [
          "Tên và chữ bạn gõ vào công cụ được xử lý ngay trên trình duyệt của bạn, không gửi về máy chủ của chúng tôi.",
          "Danh sách tên yêu thích được lưu trong bộ nhớ trình duyệt (localStorage) trên thiết bị của bạn. Xoá dữ liệu trình duyệt là xoá danh sách này.",
        ],
      },
      {
        heading: "Thống kê và quảng cáo",
        paragraphs: [
          "Chúng tôi có thể dùng công cụ thống kê để biết số lượt truy cập và trang nào được dùng nhiều.",
          "Trang web có thể hiển thị quảng cáo của Google (AdSense) hoặc đối tác. Các bên này có thể dùng cookie để hiển thị quảng cáo phù hợp. Bạn có thể quản lý quảng cáo cá nhân hoá tại trang Cài đặt quảng cáo của Google.",
        ],
      },
      {
        heading: "Liên hệ",
        paragraphs: [`Mọi câu hỏi về quyền riêng tư, vui lòng gửi email tới ${SITE.email}.`],
      },
    ],
  },
  "/dieu-khoan": {
    path: "/dieu-khoan",
    title: "Điều khoản sử dụng",
    metaTitle: `Điều khoản sử dụng | ${SITE.name}`,
    description: `Điều khoản khi sử dụng các công cụ miễn phí trên ${SITE.name}: phạm vi sử dụng, giới hạn trách nhiệm và thay đổi điều khoản.`,
    sections: [
      {
        paragraphs: [
          `Các công cụ trên ${SITE.name} được cung cấp miễn phí, “như hiện có”. Bạn tự chịu trách nhiệm khi dùng kết quả (ví dụ đặt tên trong game, đăng lên mạng xã hội).`,
          "Một số ký hiệu có thể không hiển thị trên mọi thiết bị hoặc bị game từ chối. Hãy kiểm tra trước khi dùng tính năng đổi tên có tính phí trong game.",
          "Không dùng công cụ để tạo nội dung vi phạm pháp luật, mạo danh hoặc lừa đảo.",
          "Chúng tôi có thể cập nhật điều khoản này; ngày cập nhật được ghi trong sitemap của trang.",
        ],
      },
    ],
  },
  "/lien-he": {
    path: "/lien-he",
    title: "Liên hệ",
    metaTitle: `Liên hệ | ${SITE.name}`,
    description: `Liên hệ ${SITE.name} để báo lỗi, góp ý hoặc đề xuất công cụ mới. Chúng tôi đọc mọi email gửi tới.`,
    sections: [
      {
        paragraphs: [
          `Email: ${SITE.email}`,
          "Bạn có thể báo lỗi (ký hiệu không hiển thị, copy không được…), góp ý giao diện hoặc đề xuất công cụ mới.",
        ],
      },
    ],
  },
};
