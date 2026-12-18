/** Xử lý tiếng Việt + tiện ích đếm ký tự. Thuần. */

/** Bỏ dấu tiếng Việt: NFD → xoá dấu kết hợp → đ/Đ → d/D. */
export function stripVietnamese(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .normalize("NFC");
}

/** Đếm số ký tự theo code point (emoji/chữ toán học = 1), giống cách game thường đếm. */
export function charCount(s: string): number {
  return Array.from(s).length;
}

/** Ký tự "khoảng trắng tàng hình" (Hangul Filler) game thường chấp nhận. */
export const INVISIBLE_SPACE = "ㅤ";
