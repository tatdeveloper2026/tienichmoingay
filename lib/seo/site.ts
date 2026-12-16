import type { Metadata } from "next";

/** Central SEO configuration. Every route builds its metadata here so
 * titles, canonicals and Open Graph stay consistent site-wide. */

export const SITE_NAME = "Tiện Ích Mỗi Ngày";
export const SITE_TAGLINE = "Công cụ hữu ích cho cuộc sống";
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://tienichmoingay.com"
).replace(/\/$/, "");

/**
 * Contact email carried over from the template footer.
 * PLACEHOLDER: the site owner must confirm this mailbox is real
 * before production launch.
 */
export const CONTACT_EMAIL = "lienhe@tienichmoingay.com";

export interface RouteSeo {
  path: string;
  title: string;
  description: string;
  ogImage?: string;
  /** Include in sitemap.xml. Legal pages are indexable but excluded. */
  inSitemap: boolean;
  priority: number;
  changeFrequency:
    | "daily" | "weekly" | "monthly" | "yearly";
}

export const ROUTES: Record<string, RouteSeo> = {
  home: {
    path: "/",
    title: "Lịch Âm Hôm Nay — Lịch Vạn Niên Việt Nam | Tiện Ích Mỗi Ngày",
    description:
      "Xem lịch âm hôm nay, lịch vạn niên, can chi, tiết khí, giờ hoàng đạo và đổi ngày âm dương nhanh, chính xác theo múi giờ Việt Nam.",
    ogImage: "/og/home.jpg",
    inSitemap: true, priority: 1, changeFrequency: "daily",
  },
  lichAm: {
    path: "/lich-am",
    title: "Lịch Âm Hôm Nay - Lịch Vạn Niên Việt Nam | Tiện Ích Mỗi Ngày",
    description:
      "Tra cứu lịch âm hôm nay, lịch dương, Can Chi, tiết khí và lịch vạn niên Việt Nam nhanh chóng, miễn phí.",
    inSitemap: true, priority: 0.9, changeFrequency: "daily",
  },
  lichVanNien: {
    path: "/lich-van-nien",
    title: "Lịch Vạn Niên — Lịch Âm Cả Năm, 24 Tiết Khí | Tiện Ích Mỗi Ngày",
    description:
      "Lịch vạn niên cả năm với 12 tháng âm dương, bảng 24 tiết khí, can chi và giờ hoàng đạo từng ngày, tra cứu từ 1900 đến 2100.",
    inSitemap: true, priority: 0.9, changeFrequency: "weekly",
  },
  ngayTot: {
    path: "/ngay-tot",
    title: "Xem Ngày Tốt — Cưới Hỏi, Khai Trương, Động Thổ | Tiện Ích Mỗi Ngày",
    description:
      "Tra cứu ngày tốt sắp tới theo mục đích cưới hỏi, khai trương, động thổ, xuất hành, ký kết, kèm giờ hoàng đạo. Thông tin tham khảo theo lịch vạn niên.",
    inSitemap: true, priority: 0.8, changeFrequency: "weekly",
  },
  doiNgay: {
    path: "/doi-ngay-am-duong",
    title: "Đổi Ngày Âm Dương — Âm Sang Dương, Dương Sang Âm | Tiện Ích Mỗi Ngày",
    description:
      "Đổi ngày âm sang dương và dương sang âm chính xác, có xử lý tháng nhuận, theo múi giờ Việt Nam (UTC+7). Miễn phí, không cần đăng ký.",
    inSitemap: true, priority: 0.8, changeFrequency: "monthly",
  },
  demNguocTet: {
    path: "/dem-nguoc-tet",
    title: "Đếm Ngược Tết Nguyên Đán — Còn Bao Nhiêu Ngày Nữa? | Tiện Ích Mỗi Ngày",
    description:
      "Đếm ngược đến Tết Nguyên Đán theo thời gian thực, xem ngày Tết, mốc Ông Táo, giao thừa và lịch Tết các năm sắp tới.",
    ogImage: "/og/dem-nguoc-tet.jpg",
    inSitemap: true, priority: 0.7, changeFrequency: "weekly",
  },
  tienIch: {
    path: "/tien-ich",
    title: "Tiện Ích Lịch — Công Cụ Tra Cứu Lịch Âm Miễn Phí | Tiện Ích Mỗi Ngày",
    description:
      "Tổng hợp tiện ích lịch miễn phí: đổi ngày âm dương, xem ngày tốt, lịch vạn niên, đếm ngược Tết, ngày rằm và mùng 1.",
    inSitemap: true, priority: 0.7, changeFrequency: "monthly",
  },
  ngayRam: {
    path: "/ngay-ram-mung-1",
    title: "Ngày Rằm Và Mùng 1 — Lịch Rằm, Mùng 1 Sắp Tới | Tiện Ích Mỗi Ngày",
    description:
      "Xem ngày rằm (15 âm lịch) và mùng 1 sắp tới quy đổi sang ngày dương, kèm 12 mốc rằm — mùng 1 tiếp theo để tiện cúng lễ, ăn chay.",
    inSitemap: true, priority: 0.7, changeFrequency: "weekly",
  },
  tinhSoNgay: {
    path: "/tinh-so-ngay",
    title: "Tính Số Ngày — Đếm Ngày Giữa Hai Mốc, Cộng Trừ Ngày | Tiện Ích Mỗi Ngày",
    description:
      "Tính số ngày giữa hai mốc, cộng trừ ngày và đếm ngược tới sự kiện, kèm ngày âm lịch và Can Chi tương ứng.",
    inSitemap: true, priority: 0.7, changeFrequency: "monthly",
  },
  traCuuCanChi: {
    path: "/tra-cuu-can-chi",
    title: "Tra Cứu Can Chi — Ngày, Tháng, Năm, Giờ Và 60 Hoa Giáp | Tiện Ích Mỗi Ngày",
    description:
      "Tra cứu Can Chi ngày, tháng, năm, giờ, ngũ hành nạp âm và bảng 60 hoa giáp theo lịch vạn niên Việt Nam. Thông tin tham khảo.",
    inSitemap: true, priority: 0.7, changeFrequency: "monthly",
  },
  lichNgayLe: {
    path: "/lich-ngay-le-viet-nam",
    title: "Lịch Ngày Lễ Việt Nam — Ngày Lễ Âm Dương Theo Năm | Tiện Ích Mỗi Ngày",
    description:
      "Lịch ngày lễ Việt Nam theo năm: Tết Nguyên Đán, Giỗ Tổ Hùng Vương, Quốc khánh, Trung Thu và các ngày lễ âm dương, kèm đếm ngược tới lễ sắp tới.",
    inSitemap: true, priority: 0.7, changeFrequency: "monthly",
  },
  tinhTuoi: {
    path: "/tinh-tuoi",
    title: "Tính Tuổi — Tuổi Dương, Tuổi Mụ, Can Chi, Mệnh | Tiện Ích Mỗi Ngày",
    description:
      "Tính tuổi theo ngày sinh: tuổi dương chính xác, tuổi mụ, Can Chi năm sinh, mệnh nạp âm và ngày sinh âm lịch theo múi giờ Việt Nam.",
    inSitemap: true, priority: 0.7, changeFrequency: "monthly",
  },
  demNgayKyNiem: {
    path: "/dem-ngay-ky-niem",
    title: "Đếm Ngày Kỷ Niệm — Mốc 100, 365, 1000 Ngày | Tiện Ích Mỗi Ngày",
    description:
      "Đếm số ngày đã qua từ ngày kỷ niệm, xem mốc 100, 365, 1000 ngày và ngày kỷ niệm năm tới, kèm ngày âm lịch tương ứng.",
    inSitemap: true, priority: 0.7, changeFrequency: "monthly",
  },
  gioiThieu: {
    path: "/gioi-thieu",
    title: "Giới Thiệu | Tiện Ích Mỗi Ngày",
    description:
      "Giới thiệu Tiện Ích Mỗi Ngày — hệ thống công cụ tra cứu lịch âm, lịch vạn niên và tiện ích ngày tháng miễn phí cho người Việt.",
    inSitemap: true, priority: 0.4, changeFrequency: "yearly",
  },
  lienHe: {
    path: "/lien-he",
    title: "Liên Hệ | Tiện Ích Mỗi Ngày",
    description:
      "Liên hệ với Tiện Ích Mỗi Ngày để góp ý, báo lỗi dữ liệu lịch hoặc đề xuất tiện ích mới.",
    inSitemap: true, priority: 0.4, changeFrequency: "yearly",
  },
  chinhSachBaoMat: {
    path: "/chinh-sach-bao-mat",
    title: "Chính Sách Bảo Mật | Tiện Ích Mỗi Ngày",
    description:
      "Chính sách bảo mật của tienichmoingay.com: dữ liệu thu thập, cookie, quảng cáo Google AdSense và quyền của người dùng.",
    inSitemap: false, priority: 0.3, changeFrequency: "yearly",
  },
  dieuKhoan: {
    path: "/dieu-khoan-su-dung",
    title: "Điều Khoản Sử Dụng | Tiện Ích Mỗi Ngày",
    description:
      "Điều khoản sử dụng tienichmoingay.com và lưu ý thông tin lịch vạn niên, ngày tốt mang tính tham khảo.",
    inSitemap: false, priority: 0.3, changeFrequency: "yearly",
  },
};

export function absoluteUrl(path: string): string {
  return path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;
}

/** Build Next.js Metadata for a route from the central config. */
export function buildMetadata(seo: RouteSeo): Metadata {
  const url = absoluteUrl(seo.path);
  const ogImage = seo.ogImage ?? "/og/home.jpg";
  return {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "vi_VN",
      url,
      title: seo.title,
      description: seo.description,
      images: [{ url: ogImage, width: 1200, height: 630, alt: seo.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
      images: [ogImage],
    },
    robots: { index: true, follow: true },
  };
}

/** Metadata for a dynamic /lich-am/[year] page. */
export function yearMetadata(
  year: number,
  canChiLabel: string,
  tetLabel: string,
  leapMonth: number | null,
): Metadata {
  const title = `Lịch Âm ${year} — Năm ${canChiLabel}, Tết ${tetLabel} | Tiện Ích Mỗi Ngày`;
  const description =
    `Lịch âm năm ${year} (${canChiLabel}): ngày Tết Nguyên Đán ${tetLabel}, ` +
    `bảng ${leapMonth ? "13" : "12"} tháng âm${leapMonth ? `, nhuận tháng ${leapMonth}` : ""}, ` +
    "ngày rằm và mùng 1, các ngày lễ âm lịch trong năm.";
  return buildMetadata({
    path: `/lich-am/${year}`,
    title,
    description,
    inSitemap: true,
    priority: 0.7,
    changeFrequency: "monthly",
  });
}
