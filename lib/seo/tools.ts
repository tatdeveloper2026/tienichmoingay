/** Tool/page inventory: single source for navigation, search,
 * tool cards, internal links and the sitemap page list. */

export interface ToolInfo {
  path: string;
  name: string;
  shortName: string;
  description: string;
  icon: string; // ToolIcon name (unified line-icon set), decorative
  keywords: string;
}

export const TOOLS: ToolInfo[] = [
  {
    path: "/lich-am",
    name: "Lịch Âm",
    shortName: "Lịch Âm",
    description: "Lịch âm hôm nay và lịch tháng âm dương, Can Chi, tiết khí, giờ hoàng đạo.",
    icon: "moon",
    keywords: "lich am hom nay lich thang am lich",
  },
  {
    path: "/lich-van-nien",
    name: "Lịch Vạn Niên",
    shortName: "Lịch Vạn Niên",
    description: "Lịch cả năm 12 tháng âm dương và bảng 24 tiết khí.",
    icon: "calendar",
    keywords: "lich van nien ca nam tiet khi",
  },
  {
    path: "/ngay-tot",
    name: "Xem Ngày Tốt",
    shortName: "Ngày Tốt",
    description: "Ngày tốt sắp tới theo mục đích cưới hỏi, khai trương, động thổ, xuất hành.",
    icon: "sparkles",
    keywords: "ngay tot cuoi hoi khai truong dong tho xuat hanh",
  },
  {
    path: "/doi-ngay-am-duong",
    name: "Đổi Ngày Âm Dương",
    shortName: "Đổi Ngày Âm Dương",
    description: "Đổi ngày âm sang dương và dương sang âm, có xử lý tháng nhuận.",
    icon: "repeat",
    keywords: "doi ngay am duong am sang duong duong sang am",
  },
  {
    path: "/dem-nguoc-tet",
    name: "Đếm Ngược Tết",
    shortName: "Đếm Ngược Tết",
    description: "Còn bao nhiêu ngày nữa đến Tết Nguyên Đán, mốc Ông Táo và giao thừa.",
    icon: "hourglass",
    keywords: "dem nguoc tet con bao nhieu ngay tet nguyen dan",
  },
  {
    path: "/ngay-ram-mung-1",
    name: "Ngày Rằm & Mùng 1",
    shortName: "Rằm & Mùng 1",
    description: "12 mốc rằm và mùng 1 sắp tới quy đổi sang ngày dương.",
    icon: "moon",
    keywords: "ngay ram mung 1 ram thang",
  },
  {
    path: "/tinh-so-ngay",
    name: "Tính Số Ngày",
    shortName: "Tính Số Ngày",
    description: "Số ngày giữa hai mốc, cộng trừ ngày, đếm ngược sự kiện.",
    icon: "sigma",
    keywords: "tinh so ngay dem ngay cong tru ngay",
  },
  {
    path: "/tra-cuu-can-chi",
    name: "Tra Cứu Can Chi",
    shortName: "Tra Cứu Can Chi",
    description: "Can Chi ngày, tháng, năm, giờ, nạp âm và bảng 60 hoa giáp.",
    icon: "compass",
    keywords: "can chi hoa giap nap am ngu hanh",
  },
  {
    path: "/lich-ngay-le-viet-nam",
    name: "Lịch Ngày Lễ Việt Nam",
    shortName: "Ngày Lễ",
    description: "Ngày lễ dương lịch và âm lịch Việt Nam theo năm, đếm ngược tới lễ sắp tới.",
    icon: "flag",
    keywords: "lich ngay le viet nam ngay le tet gio to trung thu",
  },
  {
    path: "/tinh-tuoi",
    name: "Tính Tuổi",
    shortName: "Tính Tuổi",
    description: "Tính tuổi dương, tuổi mụ, Can Chi và mệnh nạp âm theo ngày sinh.",
    icon: "cake",
    keywords: "tinh tuoi tuoi mu can chi nam sinh menh",
  },
  {
    path: "/dem-ngay-ky-niem",
    name: "Đếm Ngày Kỷ Niệm",
    shortName: "Kỷ Niệm",
    description: "Đếm ngày đã qua, mốc 100/365/1000 ngày và kỷ niệm năm tới.",
    icon: "heart",
    keywords: "dem ngay ky niem 100 ngay 1000 ngay anniversary",
  },
  {
    path: "/ki-tu-dac-biet",
    name: "Kí Tự Đặc Biệt",
    shortName: "Kí Tự Đặc Biệt",
    description: "Chữ kiểu, ký hiệu đẹp cho tên game Free Fire, Liên Quân, bio TikTok, Facebook. Copy 1 chạm.",
    icon: "type",
    keywords: "ki tu dac biet ky tu dac biet chu dep ten game free fire lien quan quan doan khoang trang bio tiktok facebook trai tim chu nho",
  },
  {
    path: "/tien-ich",
    name: "Tiện Ích Lịch & Ngày Tháng",
    shortName: "Tiện Ích",
    description: "Tổng hợp mọi công cụ lịch và ngày tháng miễn phí.",
    icon: "wrench",
    keywords: "tien ich cong cu lich",
  },
];

export const NAV_ITEMS = [
  { path: "/lich-am", label: "Lịch Âm" },
  { path: "/lich-van-nien", label: "Lịch Vạn Niên" },
  { path: "/ngay-tot", label: "Ngày Tốt" },
  { path: "/doi-ngay-am-duong", label: "Đổi Ngày Âm Dương" },
  { path: "/ki-tu-dac-biet", label: "Kí Tự Đặc Biệt" },
  { path: "/tien-ich", label: "Tiện Ích" },
] as const;

export function relatedTools(currentPath: string, count = 4): ToolInfo[] {
  // Chỉ gợi ý công cụ lịch cho nhau (cụm kí tự đặc biệt có link nội bộ riêng).
  const pool = TOOLS.filter(
    (tool) => tool.path !== currentPath && tool.path !== "/tien-ich" && tool.path !== "/ki-tu-dac-biet",
  );
  const start = Math.max(0, TOOLS.findIndex((tool) => tool.path === currentPath));
  return Array.from({ length: Math.min(count, pool.length) }, (_, i) => pool[(start + i) % pool.length]!);
}

/** The 10-card "Chọn Tiện Ích" section, in the order of the brief.
 * Titles/descriptions are card-specific; routes are the real tool pages. */
export const CHON_TIEN_ICH: ToolInfo[] = [
  { path: "/lich-am", name: "Lịch âm hôm nay", shortName: "Lịch Âm", description: "Ngày âm hôm nay, Can Chi, tiết khí và giờ hoàng đạo theo múi giờ Việt Nam.", icon: "moon", keywords: "lich am hom nay" },
  { path: "/lich-van-nien", name: "Lịch âm theo tháng", shortName: "Lịch Vạn Niên", description: "Lịch âm dương trọn năm 12 tháng và bảng 24 tiết khí để tra cứu nhanh.", icon: "calendar", keywords: "lich am theo thang lich van nien" },
  { path: "/doi-ngay-am-duong", name: "Đổi ngày âm dương", shortName: "Đổi Ngày Âm Dương", description: "Đổi ngày âm sang dương và dương sang âm, có xử lý tháng nhuận.", icon: "repeat", keywords: "doi ngay am duong" },
  { path: "/dem-nguoc-tet", name: "Đếm ngược Tết", shortName: "Đếm Ngược Tết", description: "Còn bao nhiêu ngày nữa đến Tết Nguyên Đán, mốc Ông Táo và giao thừa.", icon: "hourglass", keywords: "dem nguoc tet" },
  { path: "/tinh-so-ngay", name: "Tính số ngày", shortName: "Tính Số Ngày", description: "Số ngày giữa hai mốc, cộng trừ ngày và đếm ngược sự kiện.", icon: "sigma", keywords: "tinh so ngay" },
  { path: "/tra-cuu-can-chi", name: "Tra cứu Can Chi", shortName: "Tra Cứu Can Chi", description: "Can Chi ngày, tháng, năm, giờ, nạp âm và bảng 60 hoa giáp.", icon: "compass", keywords: "tra cuu can chi" },
  { path: "/ngay-tot", name: "Tra cứu ngày tốt", shortName: "Ngày Tốt", description: "Ngày tốt sắp tới cho cưới hỏi, khai trương, động thổ, xuất hành.", icon: "sparkles", keywords: "tra cuu ngay tot" },
  { path: "/lich-ngay-le-viet-nam", name: "Lịch ngày lễ Việt Nam", shortName: "Ngày Lễ", description: "Ngày lễ dương và âm lịch theo năm, đếm ngược tới lễ sắp tới.", icon: "flag", keywords: "lich ngay le viet nam" },
  { path: "/tinh-tuoi", name: "Tính tuổi", shortName: "Tính Tuổi", description: "Tuổi dương, tuổi mụ, Can Chi và mệnh nạp âm theo ngày sinh.", icon: "cake", keywords: "tinh tuoi" },
  { path: "/dem-ngay-ky-niem", name: "Đếm ngày kỷ niệm", shortName: "Kỷ Niệm", description: "Ngày đã qua, mốc 100/365/1000 ngày và kỷ niệm năm tới.", icon: "heart", keywords: "dem ngay ky niem" },
];
