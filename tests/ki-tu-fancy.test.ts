import { describe, expect, test } from "vitest";
import {
  STYLES,
  FRAMES,
  getStyle,
  orderStyles,
  renderAll,
  renderName,
  renderRandom,
  stripVietnamese,
  charCount,
  INVISIBLE_SPACE,
} from "@/lib/fancy";

const style = (id: string) => getStyle(id)!;

describe("transforms", () => {
  test("đủ 15 kiểu, id không trùng", () => {
    expect(STYLES.length).toBe(15);
    expect(new Set(STYLES.map((s) => s.id)).size).toBe(15);
  });

  test("in đậm chữ + số", () => {
    expect(style("bold").fn("Ab1")).toBe("𝐀𝐛𝟏");
  });

  test("in nghiêng: h dùng ký tự ngoại lệ ℎ", () => {
    expect(style("italic").fn("h")).toBe("ℎ");
  });

  test("script / fraktur không rơi vào lỗ Unicode", () => {
    expect(style("script").fn("BEFHILMR")).toBe("𝓑𝓔𝓕𝓗𝓘𝓛𝓜𝓡");
    expect(style("fraktur").fn("CHIRZ")).toBe("𝕮𝕳𝕴𝕽𝖅");
  });

  test("chữ nhỏ in hoa không phân biệt hoa thường", () => {
    expect(style("smallcaps").fn("Meo")).toBe("ᴍᴇᴏ");
  });

  test("lộn ngược đảo thứ tự", () => {
    expect(style("upsideDown").fn("abc")).toBe("ɔqɐ");
  });

  test("gạch ngang bỏ qua khoảng trắng", () => {
    expect(style("strike").fn("a b")).toBe("a̶ b̶");
  });

  test("chữ có dấu tiếng Việt giữ nguyên ở chế độ giữ dấu", () => {
    expect(style("bold").fn("Bé")).toBe("𝐁é");
  });

  test("mọi kiểu đều trả chuỗi khác rỗng cho tên thường", () => {
    for (const s of STYLES) expect(s.fn("Long 99").length).toBeGreaterThan(0);
  });

  test("orderStyles đưa featured lên đầu, không mất kiểu nào", () => {
    const o = orderStyles(["smallcaps", "script", "khong-ton-tai"]);
    expect(o[0]!.id).toBe("smallcaps");
    expect(o[1]!.id).toBe("script");
    expect(o.length).toBe(15);
  });
});

describe("tiếng Việt", () => {
  test("bỏ dấu", () => {
    expect(stripVietnamese("Huyền Thoại Đỉnh")).toBe("Huyen Thoai Dinh");
  });

  test("đếm ký tự theo code point", () => {
    expect(charCount("𝐀𝐛")).toBe(2);
    expect(charCount("亗ʙᴀᴏ亗")).toBe(5);
  });

  test("khoảng trắng tàng hình là U+3164", () => {
    expect(INVISIBLE_SPACE.codePointAt(0)).toBe(0x3164);
  });
});

describe("render", () => {
  test("bỏ dấu + khung", () => {
    expect(renderName("Bé Mèo", style("smallcaps"), { viMode: "strip", frame: 1 })).toBe("亗ʙᴇ ᴍᴇᴏ亗");
  });

  test("frame không hợp lệ → không khung", () => {
    expect(renderName("a", style("bold"), { viMode: "keep", frame: 99 })).toBe("𝐚");
  });

  test("renderAll trả đủ 15 dòng", () => {
    expect(renderAll("Meo", ["bold"], { viMode: "keep", frame: 0 })).toHaveLength(15);
  });

  test("renderRandom luôn có khung và dùng kiểu dễ đọc", () => {
    let i = 0;
    const seq = [0.99, 0.99, 0, 0];
    const out = renderRandom("Meo", 2, "keep", () => seq[i++ % seq.length]!);
    expect(out).toHaveLength(2);
    for (const r of out) {
      expect(["upsideDown", "strike", "underline"]).not.toContain(r.styleId);
      expect(FRAMES.some(([l]) => l && r.text.startsWith(l))).toBe(true);
    }
  });
});
