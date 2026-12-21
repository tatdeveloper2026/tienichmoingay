import type { SymbolGroup } from "./types";

/**
 * Kho ký hiệu theo nhóm. testedInGame: chỉ đặt true sau khi đã thử thật trong game
 * (hiện CHƯA thử cái nào → tất cả false).
 */
export const SYMBOL_GROUPS: SymbolGroup[] = [
  {
    id: "pho-bien",
    name: "Phổ biến",
    items: "亗 ꧁ ꧂ メ 彡 ★ ♛ ☠ ツ 乡 ঔ ᰔ 『 』 【 】 ⚔ ✧ ✦ ❖".split(" ").map((char) => ({ char })),
  },
  {
    id: "trai-tim",
    name: "Trái tim",
    items: "♥ ♡ ❤ ❥ ღ ❣ ❦ ❧ ɞ ʚ ❤︎ ♥︎".split(" ").map((char) => ({ char })),
  },
  {
    id: "ngoi-sao",
    name: "Ngôi sao",
    items: "★ ☆ ✦ ✧ ✩ ✪ ✫ ✬ ✭ ✮ ✯ ⋆ ✰ ⭑ ⭒".split(" ").map((char) => ({ char })),
  },
  {
    id: "vuong-mien",
    name: "Vương miện",
    items: "♛ ♚ ♕ ♔ ♜ ♝ ♞ ♟ ⚜ ☬".split(" ").map((char) => ({ char })),
  },
  {
    id: "vu-khi",
    name: "Vũ khí",
    items: "⚔ ⚡ ☠ ✠ ☬ ⚒ ⛏ 🗡 ⚚".split(" ").map((char) => ({ char })),
  },
  {
    id: "dau-ngoac",
    name: "Dấu ngoặc",
    items: "『 』 「 」 【 】 《 》 〖 〗 ⟦ ⟧ ⦅ ⦆ 〔 〕".split(" ").map((char) => ({ char })),
  },
  {
    id: "hoa-buom",
    name: "Hoa, bướm, dễ thương",
    items: "✿ ❀ ❁ ✾ ❃ ❋ 𓆩 𓆪 ʚ ɞ ୨ ୧ ♪ ♫ ☁ ☾ ☽ ❄ 🦋 🌸 🎀".split(" ").map((char) => ({ char })),
  },
  {
    id: "tim-mau",
    name: "Trái tim nhiều màu",
    items: "❤️ 🧡 💛 💚 💙 💜 🖤 🤍 🤎 💖 💗 💓 💞 💕 💘 💝 💔".split(" ").map((char) => ({ char })),
  },
  {
    id: "dau-dong",
    name: "Dấu đầu dòng, mũi tên",
    items: "• ◦ ‣ ▪ ▸ ► ➤ ➜ ➔ → ⇒ ✓ ✔ ✗ ✘ ☑ ➊ ➋ ➌ ➍ ➎".split(" ").map((char) => ({ char })),
  },
  {
    id: "duong-ke",
    name: "Đường kẻ ngăn cách",
    items: ["━━━━━━━━", "────────", "═══════", "┈┈┈┈┈┈┈┈", "⋆｡°✩", "✦•┈┈•✦", "─── ⋆⋅☆⋅⋆ ───", "•°•°•°•"].map(
      (char) => ({ char }),
    ),
  },
  {
    id: "cute",
    name: "Ký hiệu cute",
    items: "꒰ ꒱ ꒳ ໒ ა ʚ ɞ ୨ ୧ ⋆ ˚ ｡ ﾟ ₊ ⊹ ✩ ♡ ᵕ ᴗ ω ﹏ ‿ ◡ 🎀 🧸 🍓 🐰 🐻 🌷 ☁︎".split(" ").map((char) => ({ char })),
  },
  {
    id: "kaomoji",
    name: "Mặt cười kaomoji",
    items: [
      "(◕‿◕)",
      "(｡•ᴗ•｡)",
      "(˶ᵔ ᵕ ᵔ˶)",
      "ʕ•ᴥ•ʔ",
      "(=^･ω･^=)",
      "(っ˘ω˘ς)",
      "(◍•ᴗ•◍)",
      "(ㅅ´ ˘ `)",
      "(｡>﹏<｡)",
      "(●´ω｀●)",
      "ฅ^•ﻌ•^ฅ",
      "(╥﹏╥)",
    ].map((char) => ({ char })),
  },
  {
    id: "mui-ten",
    name: "Mũi tên",
    items: "→ ← ↑ ↓ ↔ ↕ ⇒ ⇐ ⇔ ➔ ➜ ➤ ➥ ➨ ↗ ↘ ↙ ↖ ↩ ↪ ↻ ↺ ⟶ ⇨ ⇄ ⇆ ↳ ⤴ ⤵".split(" ").map((char) => ({ char })),
  },
  {
    id: "not-nhac",
    name: "Nốt nhạc, âm nhạc",
    items: "♩ ♪ ♫ ♬ ♭ ♮ ♯ 𝄞 𝄢 🎵 🎶 🎧 🎤 🎹 🎸 🥁".split(" ").map((char) => ({ char })),
  },
  {
    id: "canh",
    name: "Cánh, thiên thần",
    items: "ʚ ɞ 𓆩 𓆪 ⊰ ⊱ ༺ ༻ ꧁ ꧂ 🪽 🦋 🕊 👼 😇".split(" ").map((char) => ({ char })),
  },
  {
    id: "hoa-ky-hieu",
    name: "Hoa, bông tuyết",
    items: "✿ ❀ ❁ ✾ ❃ ❋ ✽ ✻ ❊ ❄ ❅ ❆ ⚘ 🌸 🌹 🌻 🌷 🌼 🪷 🌺".split(" ").map((char) => ({ char })),
  },
  {
    id: "dong-vat",
    name: "Mèo và thú cưng",
    items: "🐱 🐾 🐈 🐶 🐰 🐻 🦊 🐼 🐧 🦁 🐯 🐸 ฅ ⋏".split(" ").map((char) => ({ char })),
  },
  {
    id: "tick",
    name: "Dấu tick, dấu x",
    items: "✓ ✔ ☑ ☐ ☒ ✗ ✘ ✕ ✖ ✅ ❎ ❌ √".split(" ").map((char) => ({ char })),
  },
  {
    id: "ban-phim-ky-hieu",
    name: "Ký hiệu không có trên bàn phím",
    items: "© ® ™ ° ± × ÷ ≠ ≈ ≤ ≥ ∞ ₫ € £ ¥ § ¶ † …".split(" ").map((char) => ({ char })),
  },
  {
    id: "hoang-gia",
    name: "Hoàng gia (emoji màu)",
    items: "👑 💎 🏆 🥇 🔱 ⚜️ 🦁 🐉 🛡️ 🗡️ ⚔️ 🌟".split(" ").map((char) => ({ char })),
  },
  {
    id: "sao-mau",
    name: "Ngôi sao màu, lấp lánh",
    items: "⭐ 🌟 ✨ 💫 🌠 🌌 🪐 🌙".split(" ").map((char) => ({ char })),
  },
  {
    id: "khoang-trang",
    name: "Các loại khoảng trắng",
    items: [
      { char: "\u3164", label: "Hangul Filler (U+3164)" },
      { char: "\uffa0", label: "Hangul nửa rộng (U+FFA0)" },
      { char: "\u2800", label: "Ô trống chữ nổi (U+2800)" },
      { char: "\u2003", label: "Dấu cách rộng (U+2003)" },
      { char: "\u00a0", label: "Dấu cách không ngắt (U+00A0)" },
      { char: "\u200b", label: "Không độ rộng (U+200B)" },
    ],
  },
];

export function getSymbolGroup(id: string): SymbolGroup | undefined {
  return SYMBOL_GROUPS.find((g) => g.id === id);
}
