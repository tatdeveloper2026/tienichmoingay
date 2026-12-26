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

/** Date of the last site-wide content/metadata revision. */
const CONTENT_UPDATED = "2026-12-17";

export interface RouteSeo {
  path: string;
  title: string;
  description: string;
  ogImage?: string;
  /** Include in sitemap.xml. */
  inSitemap: boolean;
  /** Real date (yyyy-mm-dd) the page content last changed. Update it
   * whenever the page's visible content changes; never a future date. */
  lastModified: string;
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
    lastModified: "2026-12-18",
    inSitemap: true, priority: 1, changeFrequency: "daily",
  },
  lichAm: {
    path: "/lich-am",
    title: "Lịch Âm Tháng Này — Xem Lịch Âm Dương Theo Tháng",
    description:
      "Lịch âm tháng này và các tháng khác từ 1900–2100: ngày âm từng ô, mùng 1, Rằm, tháng đủ/thiếu, tháng nhuận, theo giờ Việt Nam.",
    lastModified: CONTENT_UPDATED,
    inSitemap: true, priority: 0.9, changeFrequency: "daily",
  },
  lichVanNien: {
    path: "/lich-van-nien",
    title: "Lịch Vạn Niên — Lịch Âm Cả Năm, 24 Tiết Khí, Can Chi",
    description:
      "Lịch vạn niên cả năm: 12 tháng âm dương, bảng 24 tiết khí, Can Chi và giờ hoàng đạo từng ngày, tra cứu từ 1900 đến 2100.",
    lastModified: CONTENT_UPDATED,
    inSitemap: true, priority: 0.9, changeFrequency: "weekly",
  },
  lichAmNgayMai: {
    path: "/lich-am/ngay-mai",
    title: "Lịch Âm Ngày Mai — Ngày Mai Là Ngày Bao Nhiêu Âm Lịch?",
    description:
      "Ngày mai là ngày bao nhiêu âm lịch, thứ mấy, tốt hay xấu: Can Chi, giờ hoàng đạo, việc nên làm, tuổi xung, theo giờ Việt Nam.",
    lastModified: "2026-12-23",
    inSitemap: true, priority: 0.8, changeFrequency: "daily",
  },
  ngayTot: {
    path: "/ngay-tot",
    title: "Xem Ngày Tốt — Cưới Hỏi, Khai Trương, Động Thổ",
    description:
      "Tra ngày tốt sắp tới cho cưới hỏi, khai trương, động thổ, xuất hành, ký kết, kèm giờ hoàng đạo. Tham khảo theo lịch vạn niên.",
    lastModified: CONTENT_UPDATED,
    inSitemap: true, priority: 0.8, changeFrequency: "weekly",
  },
  doiNgay: {
    path: "/doi-ngay-am-duong",
    title: "Đổi Ngày Âm Dương — Âm Sang Dương, Dương Sang Âm",
    description:
      "Đổi ngày âm sang dương và dương sang âm, có xử lý tháng nhuận, theo múi giờ Việt Nam (UTC+7). Miễn phí, không cần đăng ký.",
    lastModified: CONTENT_UPDATED,
    inSitemap: true, priority: 0.8, changeFrequency: "monthly",
  },
  demNguocTet: {
    path: "/dem-nguoc-tet",
    title: "Đếm Ngược Tết Nguyên Đán — Còn Bao Nhiêu Ngày Nữa?",
    description:
      "Đếm ngược đến Tết Nguyên Đán theo thời gian thực, xem ngày Tết, mốc Ông Táo, giao thừa và lịch Tết các năm sắp tới.",
    ogImage: "/og/dem-nguoc-tet.jpg",
    lastModified: CONTENT_UPDATED,
    inSitemap: true, priority: 0.7, changeFrequency: "weekly",
  },
  lichNghiTet2027: {
    path: "/lich-nghi-tet-2027",
    title: "Lịch Nghỉ Tết 2027 Chính Thức: Nghỉ 7 Ngày, Từ 28 Tháng Chạp",
    description:
      "Lịch nghỉ Tết 2027: 7 ngày, thứ Năm 04/02 đến hết 10/02/2027 (28 Chạp – mùng 5 Tết). Ngày âm, nghỉ bù, công ty tư, học sinh.",
    lastModified: "2026-12-25",
    inSitemap: true, priority: 0.8, changeFrequency: "weekly",
  },
  ongTao2027: {
    path: "/cung-ong-cong-ong-tao-2027",
    title: "Cúng Ông Công Ông Táo 2027 Ngày Nào, Giờ Nào Đẹp?",
    description:
      "Cúng ông Công ông Táo 2027: 23 tháng Chạp là thứ Bảy 30/01/2027. Giờ hoàng đạo các ngày 20–23 Chạp, mâm cúng, thả cá chép.",
    lastModified: "2026-12-26",
    inSitemap: true, priority: 0.7, changeFrequency: "monthly",
  },
  nam2027: {
    path: "/nam-2027-la-nam-con-gi",
    title: "Năm 2027 Là Năm Con Gì? Đinh Mùi Mệnh Gì, Hợp Tuổi Nào",
    description:
      "Năm 2027 là năm Đinh Mùi (con Dê), mệnh Thiên Hà Thủy, từ 06/02/2027 đến 25/01/2028. Hợp tuổi, màu hợp mệnh, tam tai, các năm tuổi Mùi.",
    lastModified: "2026-12-25",
    inSitemap: true, priority: 0.7, changeFrequency: "monthly",
  },
  tienIch: {
    path: "/tien-ich",
    title: "Tiện Ích Lịch — Công Cụ Tra Cứu Lịch Âm Miễn Phí",
    description:
      "Tổng hợp tiện ích lịch miễn phí: đổi ngày âm dương, xem ngày tốt, lịch vạn niên, đếm ngược Tết, ngày rằm và mùng 1.",
    lastModified: "2026-12-20",
    inSitemap: true, priority: 0.7, changeFrequency: "monthly",
  },
  ngayRam: {
    path: "/ngay-ram-mung-1",
    title: "Ngày Rằm Và Mùng 1 — Lịch Rằm, Mùng 1 Sắp Tới",
    description:
      "Ngày Rằm (15 âm lịch) và mùng 1 sắp tới quy đổi sang ngày dương, kèm 12 mốc tiếp theo để tiện sắp xếp cúng lễ, ăn chay.",
    lastModified: CONTENT_UPDATED,
    inSitemap: true, priority: 0.7, changeFrequency: "weekly",
  },
  tinhSoNgay: {
    path: "/tinh-so-ngay",
    title: "Tính Số Ngày — Đếm Ngày Giữa Hai Mốc, Cộng Trừ Ngày",
    description:
      "Tính số ngày giữa hai mốc, cộng trừ ngày và đếm ngược tới sự kiện, kèm ngày âm lịch và Can Chi tương ứng.",
    lastModified: CONTENT_UPDATED,
    inSitemap: true, priority: 0.7, changeFrequency: "monthly",
  },
  traCuuCanChi: {
    path: "/tra-cuu-can-chi",
    title: "Tra Cứu Can Chi — Ngày, Tháng, Năm, Giờ, 60 Hoa Giáp",
    description:
      "Tra Can Chi ngày, tháng, năm, giờ, ngũ hành nạp âm và bảng 60 hoa giáp theo lịch vạn niên Việt Nam. Thông tin tham khảo.",
    lastModified: CONTENT_UPDATED,
    inSitemap: true, priority: 0.7, changeFrequency: "monthly",
  },
  lichNgayLe: {
    path: "/lich-ngay-le-viet-nam",
    title: "Lịch Ngày Lễ Việt Nam — Ngày Lễ Âm Dương Theo Năm",
    description:
      "Ngày lễ Việt Nam theo năm: Tết Nguyên Đán, Giỗ Tổ Hùng Vương, Quốc khánh, Trung Thu và lễ âm dương khác, kèm đếm ngược.",
    lastModified: CONTENT_UPDATED,
    inSitemap: true, priority: 0.7, changeFrequency: "monthly",
  },
  tinhTuoi: {
    path: "/tinh-tuoi",
    title: "Tính Tuổi — Tuổi Dương, Tuổi Mụ, Can Chi, Mệnh",
    description:
      "Tính tuổi theo ngày sinh: tuổi dương chính xác, tuổi mụ, Can Chi năm sinh, mệnh nạp âm và ngày sinh âm lịch theo giờ Việt Nam.",
    lastModified: CONTENT_UPDATED,
    inSitemap: true, priority: 0.7, changeFrequency: "monthly",
  },
  demNgayKyNiem: {
    path: "/dem-ngay-ky-niem",
    title: "Đếm Ngày Kỷ Niệm — Mốc 100, 365, 1000 Ngày Bên Nhau",
    description:
      "Đếm số ngày đã qua từ ngày kỷ niệm, xem mốc 100, 365, 1000 ngày và ngày kỷ niệm năm tới, kèm ngày âm lịch tương ứng.",
    lastModified: CONTENT_UPDATED,
    inSitemap: true, priority: 0.7, changeFrequency: "monthly",
  },
  gioiThieu: {
    path: "/gioi-thieu",
    title: "Giới Thiệu | Tiện Ích Mỗi Ngày",
    description:
      "Giới thiệu Tiện Ích Mỗi Ngày: công cụ lịch âm, lịch vạn niên và tạo kí tự đặc biệt, chữ đẹp miễn phí cho người Việt.",
    lastModified: "2026-12-20",
    inSitemap: true, priority: 0.4, changeFrequency: "yearly",
  },
  lienHe: {
    path: "/lien-he",
    title: "Liên Hệ | Tiện Ích Mỗi Ngày",
    description:
      "Liên hệ với Tiện Ích Mỗi Ngày để góp ý, báo lỗi dữ liệu lịch hoặc đề xuất tiện ích mới.",
    lastModified: CONTENT_UPDATED,
    inSitemap: true, priority: 0.4, changeFrequency: "yearly",
  },
  chinhSachBaoMat: {
    path: "/chinh-sach-bao-mat",
    title: "Chính Sách Bảo Mật | Tiện Ích Mỗi Ngày",
    description:
      "Chính sách bảo mật của tienichmoingay.com: dữ liệu thu thập, cookie, quảng cáo Google AdSense và quyền của người dùng.",
    lastModified: "2026-12-18",
    inSitemap: true, priority: 0.3, changeFrequency: "yearly",
  },
  dieuKhoan: {
    path: "/dieu-khoan-su-dung",
    title: "Điều Khoản Sử Dụng | Tiện Ích Mỗi Ngày",
    description:
      "Điều khoản sử dụng tienichmoingay.com và lưu ý thông tin lịch vạn niên, ngày tốt mang tính tham khảo.",
    lastModified: CONTENT_UPDATED,
    inSitemap: true, priority: 0.3, changeFrequency: "yearly",
  },
};

/** Absolute URL. The home page is the bare origin (no trailing slash),
 * matching the canonical Next.js emits, so canonical, sitemap and
 * JSON-LD all use one form. */
export function absoluteUrl(path: string): string {
  return path === "/" ? SITE_URL : `${SITE_URL}${path}`;
}

/**
 * /lich-am/[year] pages exist for 1900–2100 but only a small window
 * around the current Vietnam year is indexable and listed in the
 * sitemap; the rest are noindex,nofollow to avoid hundreds of thin pages.
 */
export const YEAR_PAGE_LAST_MODIFIED = CONTENT_UPDATED;

export function indexableYearRange(currentVnYear: number): { from: number; to: number } {
  return { from: currentVnYear - 1, to: currentVnYear + 3 };
}

export function isIndexableYear(year: number, currentVnYear: number): boolean {
  const { from, to } = indexableYearRange(currentVnYear);
  return year >= from && year <= to;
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

/** Metadata for a dynamic /lich-am/[year] page. Years outside the
 * indexable window get noindex,nofollow. */
export function yearMetadata(
  year: number,
  canChiLabel: string,
  tetLabel: string,
  leapMonth: number | null,
  currentVnYear: number,
): Metadata {
  const title = `Lịch Âm ${year} — Năm ${canChiLabel}, Tết ${tetLabel}`;
  const description =
    `Lịch âm ${year} (${canChiLabel}): Tết ${tetLabel}, ` +
    `bảng ${leapMonth ? "13" : "12"} tháng âm${leapMonth ? ` (nhuận tháng ${leapMonth})` : ""}, ` +
    "ngày Rằm, mùng 1 và lễ âm lịch trong năm.";
  const indexable = isIndexableYear(year, currentVnYear);
  const metadata = buildMetadata({
    path: `/lich-am/${year}`,
    title,
    description,
    lastModified: YEAR_PAGE_LAST_MODIFIED,
    inSitemap: indexable,
    priority: 0.7,
    changeFrequency: "monthly",
  });
  return indexable
    ? metadata
    // nofollow: stops Googlebot walking year → year+1 → … → 2100 (seen
    // 20–23/12: ~25 crawls of /lich-am/2072…2100, 0 of new pages).
    : { ...metadata, robots: { index: false, follow: false } };
}
