import { getStyle } from "@/lib/fancy";

/**
 * Sinh mẫu từ bộ chuyển chữ (không gõ tay Unicode → không sai mã).
 * names cách nhau bằng dấu cách; frames cũng vậy ("_" = chỗ đặt tên), xoay vòng theo tên.
 * Dấu "." trong names/frames = dấu cách.
 */
export function mk(styleId: string, names: string, frames = "_"): string[] {
  const style = getStyle(styleId);
  if (!style) throw new Error(`Không có kiểu chữ ${styleId}`);
  const fs = frames.split(" ").map((f) => f.replaceAll(".", " "));
  return names
    .split(" ")
    .map((n, i) => (fs[i % fs.length] ?? "_").replace("_", () => style.fn(n.replaceAll(".", " "))));
}

export const FAQ_SQUARE = {
  q: "Vì sao ký hiệu hiện ô vuông?",
  a: "Font của game hoặc điện thoại không có ký tự đó. Hãy đổi sang ký hiệu khác và dán thử trước khi xác nhận.",
};
