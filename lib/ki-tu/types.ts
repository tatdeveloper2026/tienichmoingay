/** Kiểu dữ liệu nội dung — tách khỏi UI để template nào cũng dùng được. */

export interface FaqItem {
  q: string;
  a: string;
}

export interface GuideSection {
  title: string;
  body: string[];
}

export interface SymbolItem {
  char: string;
  /** Nhãn hiển thị — bắt buộc với ký tự vô hình. */
  label?: string;
  /** Đã thử đặt tên trong game thật (Free Fire / Liên Quân) và hiển thị đúng. */
  testedInGame?: boolean;
}

export interface SymbolGroup {
  id: string;
  name: string;
  items: SymbolItem[];
}

export interface GameLimit {
  id: "free-fire" | "lien-quan" | "pubg";
  name: string;
  /** Số ký tự tối đa (đếm theo code point). */
  maxChars: number;
  /** false = số minh hoạ, CHƯA kiểm chứng trong game. */
  verified: boolean;
  note?: string;
}

export type ViMode = "keep" | "strip";

/** Một trang trong cụm "kí tự đặc biệt". */
export interface ToolPage {
  /** "" = trang trụ /ki-tu-dac-biet, còn lại /ki-tu-dac-biet/<slug>. */
  slug: string;
  /** Từ khoá chính (để kiểm tra title/H1/description có chứa). */
  keyword: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  /** Tên mặc định trong ô nhập. */
  defaultName: string;
  defaultViMode: ViMode;
  /** id kiểu chữ đưa lên đầu danh sách. */
  featuredStyles: string[];
  /** Chỉ số khung mặc định trong FRAMES (0 = không khung). */
  defaultFrame: number;
  /** Game hiển thị bộ đếm ký tự. */
  games: GameLimit["id"][];
  /** id nhóm ký hiệu hiển thị (thứ tự = thứ tự hiển thị). */
  symbolGroups: string[];
  /** Mẫu tên/chữ có sẵn — PHẢI render trong HTML (SSR). */
  samples: string[];
  /** Hướng dẫn riêng của trang (nội dung chính cho Google/AdSense). */
  guide: GuideSection[];
  faqs: FaqItem[];
  /** slug các trang liên quan. */
  related: string[];
  /** YYYY-MM-DD — sửa nội dung trang nào cập nhật ngày trang đó. */
  lastmod: string;
  /** false = chưa đủ nội dung → không vào sitemap, route trả 404. */
  published: boolean;
}
