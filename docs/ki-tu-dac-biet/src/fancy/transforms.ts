/**
 * Biến đổi chữ thường → kiểu chữ Unicode đặc biệt. Thuần, không phụ thuộc DOM.
 * Chữ ngoài A–Z/a–z/0–9 (vd chữ có dấu tiếng Việt) giữ nguyên — xử lý dấu ở vietnamese.ts.
 */

export interface FancyStyle {
  id: string;
  /** Tên tiếng Việt hiển thị. */
  name: string;
  fn: (s: string) => string;
}

const UPPER_A = 0x41;
const LOWER_A = 0x61;
const DIGIT_0 = 0x30;

interface Block {
  upper: number;
  lower: number;
  digit?: number;
  /** Ngoại lệ: ký tự nằm ngoài khối liên tục (lỗ trong Unicode). */
  exceptions?: Record<string, string>;
}

const BLOCKS = {
  bold: { upper: 0x1d400, lower: 0x1d41a, digit: 0x1d7ce },
  italic: { upper: 0x1d434, lower: 0x1d44e, exceptions: { h: "ℎ" } },
  boldItalic: { upper: 0x1d468, lower: 0x1d482 },
  script: { upper: 0x1d4d0, lower: 0x1d4ea }, // bold script — không lỗ
  fraktur: { upper: 0x1d56c, lower: 0x1d586 }, // bold fraktur — không lỗ
  sansBold: { upper: 0x1d5d4, lower: 0x1d5ee, digit: 0x1d7ec },
  sansItalic: { upper: 0x1d608, lower: 0x1d622 },
  mono: { upper: 0x1d670, lower: 0x1d68a, digit: 0x1d7f6 },
  fullwidth: { upper: 0xff21, lower: 0xff41, digit: 0xff10 },
  circled: { upper: 0x24b6, lower: 0x24d0 },
} satisfies Record<string, Block>;

function mapBlock(block: Block) {
  return (s: string) =>
    Array.from(s)
      .map((ch) => {
        if (block.exceptions?.[ch]) return block.exceptions[ch];
        const c = ch.codePointAt(0)!;
        if (c >= UPPER_A && c < UPPER_A + 26) return String.fromCodePoint(block.upper + c - UPPER_A);
        if (c >= LOWER_A && c < LOWER_A + 26) return String.fromCodePoint(block.lower + c - LOWER_A);
        if (block.digit !== undefined && c >= DIGIT_0 && c < DIGIT_0 + 10)
          return String.fromCodePoint(block.digit + c - DIGIT_0);
        return ch;
      })
      .join("");
}

/** Bảng 26 chữ a–z (không phân biệt hoa thường). */
function mapTable(table: string) {
  const chars = Array.from(table);
  return (s: string) =>
    Array.from(s)
      .map((ch) => {
        const i = ch.toLowerCase().charCodeAt(0) - LOWER_A;
        return ch.length === 1 && i >= 0 && i < 26 ? chars[i] : ch;
      })
      .join("");
}

const SMALL_CAPS = "ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ";
const SUPERSCRIPT = "ᵃᵇᶜᵈᵉᶠᵍʰⁱʲᵏˡᵐⁿᵒᵖᑫʳˢᵗᵘᵛʷˣʸᶻ";
const UPSIDE: Record<string, string> = {
  a: "ɐ", b: "q", c: "ɔ", d: "p", e: "ǝ", f: "ɟ", g: "ƃ", h: "ɥ", i: "ᴉ", j: "ɾ", k: "ʞ", l: "l", m: "ɯ",
  n: "u", o: "o", p: "d", q: "b", r: "ɹ", s: "s", t: "ʇ", u: "n", v: "ʌ", w: "ʍ", x: "x", y: "ʎ", z: "z",
  "?": "¿", "!": "¡", ".": "˙",
};

/** Thêm dấu kết hợp sau mỗi ký tự (trừ khoảng trắng). */
function combining(mark: string) {
  return (s: string) => Array.from(s).map((ch) => (/\s/.test(ch) ? ch : ch + mark)).join("");
}

export const STYLES: FancyStyle[] = [
  { id: "bold", name: "In đậm", fn: mapBlock(BLOCKS.bold) },
  { id: "italic", name: "In nghiêng", fn: mapBlock(BLOCKS.italic) },
  { id: "boldItalic", name: "Đậm nghiêng", fn: mapBlock(BLOCKS.boldItalic) },
  { id: "script", name: "Viết tay", fn: mapBlock(BLOCKS.script) },
  { id: "fraktur", name: "Cổ điển", fn: mapBlock(BLOCKS.fraktur) },
  { id: "sansBold", name: "Đậm hiện đại", fn: mapBlock(BLOCKS.sansBold) },
  { id: "sansItalic", name: "Nghiêng hiện đại", fn: mapBlock(BLOCKS.sansItalic) },
  { id: "mono", name: "Máy đánh chữ", fn: mapBlock(BLOCKS.mono) },
  { id: "smallcaps", name: "Chữ nhỏ in hoa", fn: mapTable(SMALL_CAPS) },
  { id: "superscript", name: "Chữ nhỏ trên cao", fn: mapTable(SUPERSCRIPT) },
  { id: "circled", name: "Khoanh tròn", fn: mapBlock(BLOCKS.circled) },
  { id: "fullwidth", name: "Chữ rộng", fn: mapBlock(BLOCKS.fullwidth) },
  {
    id: "upsideDown",
    name: "Lộn ngược",
    fn: (s) =>
      Array.from(s)
        .reverse()
        .map((ch) => UPSIDE[ch.toLowerCase()] ?? ch)
        .join(""),
  },
  { id: "strike", name: "Gạch ngang", fn: combining("̶") },
  { id: "underline", name: "Gạch chân", fn: combining("̲") },
];

export function getStyle(id: string): FancyStyle | undefined {
  return STYLES.find((s) => s.id === id);
}

/** Sắp xếp: kiểu "featured" của trang lên đầu, còn lại giữ thứ tự gốc. */
export function orderStyles(featured: string[]): FancyStyle[] {
  const head = featured.map(getStyle).filter((s): s is FancyStyle => !!s);
  return [...head, ...STYLES.filter((s) => !featured.includes(s.id))];
}
