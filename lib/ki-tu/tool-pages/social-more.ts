import type { ToolPage } from "../types";
import { FAQ_SQUARE, mk } from "./mk";

/**
 * Đợt 2 (20/12/2026) — trang ký hiệu + mạng xã hội: cute, vương miện, ngôi sao, tên TikTok.
 * Ký tự hiếm (khối Yi ꒰ ꒱ ꒳) có cảnh báo trong FAQ; tránh chữ Canada (ᐢ ᗜ) và dấu kết hợp chồng.
 */
export const SOCIAL_MORE_PAGES: ToolPage[] = [
  {
    slug: "cute",
    keyword: "kí tự đặc biệt cute",
    metaTitle: "Kí tự đặc biệt cute ʚ♡ɞ: ký hiệu dễ thương copy nhanh",
    metaDescription:
      "Kho kí tự đặc biệt cute: nơ 🎀, mặt cười kaomoji, ʚ ɞ, ꒰ ꒱, mây và hoa. Ghép với tên của bạn, bấm là copy để dán vào bio, game.",
    h1: "Kí tự đặc biệt cute, dễ thương",
    intro:
      "Bấm một ký hiệu hoặc mẫu để copy. Muốn ghép với tên, gõ tên vào ô nhập và chọn khung ʚ ɞ, hoa hay ngôi sao, rồi copy dòng bạn thích.",
    defaultName: "Mochi",
    defaultViMode: "strip",
    featuredStyles: ["superscript", "script", "smallcaps"],
    defaultFrame: 12,
    games: [],
    symbolGroups: ["cute", "kaomoji", "hoa-buom", "trai-tim"],
    samples: [
      "ʚ🎀ɞ",
      "₊˚⊹♡",
      "⋆｡ﾟ☁︎｡⋆",
      "꒰ა ♡ ໒꒱",
      "(˶ᵔ ᵕ ᵔ˶)",
      "(｡•ᴗ•｡)♡",
      "ʕ•ᴥ•ʔ",
      "ʕっ•ᴥ•ʔっ",
      "(=^･ω･^=)",
      "(っ˘ω˘ς)",
      "(◕ᴗ◕✿)",
      "( ˘ ³˘)♥",
      "(ㅅ´ ˘ `)",
      "ପ(๑•ᴗ•๑)ଓ ♡",
      "૮ ˶ᵔ ᵕ ᵔ˶ ა",
      "✧˖°🎀°˖✧",
      "🍓⋆｡˚🧸",
      "🌷₊˚⊹",
      "˚₊‧꒰ა 🎀 ໒꒱ ‧₊˚",
      "(◍•ᴗ•◍)❤",
      "ฅ^•ﻌ•^ฅ",
      "(｡>﹏<｡)",
      "(●´ω｀●)",
      ...mk("script", "Momo Pudding Cookie Muffin Latte Puffy Bon", "ʚ_ɞ ꒰_꒱ ୨_୧"),
      ...mk("superscript", "baby.bear sweet.pie tiny.bun soft.cloud", "₊˚⊹_⊹˚₊ ♡_♡"),
      ...mk("smallcaps", "em.be dang.yeu bong.bong ga.con heo.hong vit.vang", "🎀_ ୨_୧"),
      ...mk("fullwidth", "cute soft kawaii", "☁︎_☁︎"),
      ...mk("script", "sweetie lovely darling", "‧₊˚_˚₊‧"),
    ],
    guide: [
      {
        title: "Ký hiệu cute đến từ đâu?",
        body: [
          "Phần lớn là chữ cái và chữ số của hệ chữ khác được mượn vì trông đáng yêu: ʚ ɞ là chữ cái phiên âm quốc tế, ୨ ୧ là chữ số Odia (Ấn Độ), ໒ là chữ số Lào, ꒰ ꒱ ꒳ là bộ thủ chữ Di (Trung Quốc).",
          "Mặt cười kaomoji như (｡•ᴗ•｡) hay ʕ•ᴥ•ʔ bắt nguồn từ Nhật Bản, ghép từ dấu câu và chữ cái nên dán được như chữ thường, không phải emoji.",
        ],
      },
      {
        title: "Ghép ký hiệu cute với tên",
        body: [
          "Gõ tên vào ô nhập, chọn khung ʚ ɞ hoặc thêm ký hiệu từ kho bên dưới. Một cặp ký hiệu hai bên là đủ xinh, nhiều hơn sẽ khó đọc trên màn hình điện thoại.",
          "Dùng cho tên game thì chọn ký hiệu đơn sắc như ʚ ɞ ♡ ✿ trước. Ký hiệu hiếm và emoji hợp hơn với bio, tin nhắn và chú thích ảnh.",
        ],
      },
    ],
    faqs: [
      {
        q: "꒰ ꒱ và ꒳ là ký tự gì?",
        a: "Đây là bộ thủ chữ Di trong Unicode. Điện thoại đời mới thường hiển thị được, nhưng máy cũ hoặc font trong game có thể hiện ô vuông. Hãy dán thử trước.",
      },
      {
        q: "Kaomoji khác emoji thế nào?",
        a: "Kaomoji ghép từ nhiều ký tự văn bản nên đổi màu theo chữ và trông giống nhau trên mọi máy. Emoji là một hình màu, mỗi hãng điện thoại vẽ hơi khác nhau.",
      },
      {
        q: "Ký hiệu cute có dùng làm tên game được không?",
        a: "Tuỳ game. Font trong game thường có ít ký tự hơn điện thoại, nên ʚ ɞ ♡ ✿ dễ hiện đúng hơn ꒰ ꒱ hay kaomoji dài. Luôn dán thử trước khi xác nhận.",
      },
      FAQ_SQUARE,
    ],
    related: ["trai-tim", "ten-nu", "play-together", "bio-tiktok"],
    lastmod: "2026-12-20",
    published: true,
  },
  {
    slug: "vuong-mien",
    keyword: "kí tự vương miện",
    metaTitle: "Kí tự vương miện ♛ ♔ 👑: copy cho tên Free Fire, game",
    metaDescription:
      "Copy kí tự vương miện ♛ ♚ ♕ ♔ 👑 và ký hiệu hoàng gia cho tên Free Fire, Liên Quân. Có sẵn mẫu tên vua, nữ hoàng, copy 1 chạm.",
    h1: "Kí tự vương miện, copy 1 chạm",
    intro:
      "Bấm ♛ ♔ 👑 để copy, hoặc gõ tên rồi chọn khung vương miện. Có sẵn mẫu tên vua, nữ hoàng, hoàng tử cho Free Fire và các game khác.",
    defaultName: "King",
    defaultViMode: "strip",
    featuredStyles: ["bold", "fraktur", "script"],
    defaultFrame: 4,
    games: ["free-fire"],
    symbolGroups: ["vuong-mien", "hoang-gia", "ngoi-sao", "dau-ngoac"],
    samples: [
      "♛♚♛",
      "♔♕♔",
      "👑♛👑",
      "⚜♛⚜",
      "꧁♛꧂",
      "亗♛亗",
      ...mk("bold", "King Queen Prince Emperor Royal Lord Duke Baron", "♛_♛ ♔_♔ 👑_👑"),
      ...mk("fraktur", "Vua HoangDe ChuaTe DeVuong VuaRung NuHoang ThaiTu", "♚_♚ ⚜_⚜"),
      ...mk("script", "Queenie Princess Lady Duchess Empress Goddess", "♕_♕ 👑_ ✧_✧"),
      ...mk("smallcaps", "vua.ff ong.hoang co.chu bao.chua vua.nho", "♔_ _♔ 『_』"),
      ...mk("sansBold", "KingFF BossFF TopOne Legend Master", "👑_ ♛_"),
      ...mk("bold", "Crown Throne Kingdom Majesty Highness", "☬_☬ _♛"),
      ...mk("superscript", "king crown royal", "♛_"),
    ],
    guide: [
      {
        title: "Các loại vương miện khác nhau thế nào?",
        body: [
          "♔ ♕ ♚ ♛ vốn là quân Vua và quân Hậu trong bộ ký hiệu cờ vua: ♔ ♕ là bản trắng (rỗng), ♚ ♛ là bản đen (đặc). Đây là ký tự văn bản, đổi màu theo chữ.",
          "👑 là emoji có màu vàng cố định, mỗi hãng điện thoại vẽ hơi khác nhau. ⚜ (hoa huệ) và ☬ hay được ghép cùng vương miện cho tên kiểu hoàng gia.",
        ],
      },
      {
        title: "Đặt tên Free Fire có vương miện",
        body: [
          "Gõ tên, chọn khung ♛ rồi bấm Copy. Trong Free Fire, mở hồ sơ, bấm sửa tên, giữ vào ô nhập để dán và xem trước khi xác nhận.",
          "Nhiều hướng dẫn ghi tên Free Fire tối đa 12 ký tự, chưa có xác nhận chính thức. Mỗi vương miện tính một ký tự, khung hai bên tốn hai. Trong game, nên thử ♛ ♚ trước 👑 vì font game có thể không có emoji màu.",
        ],
      },
    ],
    faqs: [
      {
        q: "♛ và 👑 khác nhau thế nào?",
        a: "♛ là ký hiệu văn bản một màu, dễ hiện đúng trong game. 👑 là emoji màu, đẹp trong tin nhắn, bio nhưng có thể hiện ô vuông ở game không hỗ trợ emoji.",
      },
      {
        q: "Vương miện tính là mấy ký tự?",
        a: "♛ ♔ 👑 mỗi cái thường tính một ký tự. Một số ký hiệu như ⚜️ có kèm ký tự ẩn chọn kiểu emoji nên có thể bị tính là hai.",
      },
      {
        q: "Gõ vương miện trên điện thoại thế nào?",
        a: "👑 có trong bàn phím emoji, tìm “crown” hoặc “vương miện”. Các ký hiệu ♛ ♔ không có sẵn trên bàn phím, bạn copy ở trang này rồi dán.",
      },
      FAQ_SQUARE,
    ],
    related: ["free-fire", "ten-game-nam", "ngoi-sao", "quan-doan"],
    lastmod: "2026-12-20",
    published: true,
  },
  {
    slug: "ngoi-sao",
    keyword: "kí tự ngôi sao",
    metaTitle: "Kí tự ngôi sao ★ ☆ ✦ ✧: copy ngôi sao đẹp",
    metaDescription:
      "Copy kí tự ngôi sao ★ ☆ ✦ ✧ ✩ ⋆, sao lấp lánh ✨ và đường kẻ bằng sao cho tên game, bio, tin nhắn. Bấm là copy ngay.",
    h1: "Kí tự ngôi sao đẹp, bấm để copy",
    intro:
      "Bấm ngôi sao bất kỳ để copy. Có sao đặc, sao rỗng, sao bốn cánh, sao nhỏ và mẫu trang trí ghép sẵn để dán vào tên hoặc tiểu sử.",
    defaultName: "Star",
    defaultViMode: "strip",
    featuredStyles: ["script", "smallcaps", "bold"],
    defaultFrame: 3,
    games: [],
    symbolGroups: ["ngoi-sao", "sao-mau", "duong-ke"],
    samples: [
      "★彡",
      "彡★",
      "☆彡",
      "✦✧✦",
      "⋆⭒˚｡⋆",
      "⋆｡˚☆˚｡⋆",
      "✧･ﾟ: *✧･ﾟ:*",
      "*:･ﾟ✧*:･ﾟ✧",
      "☆*:.｡.o(≧▽≦)o.｡.:*☆",
      "✦ ✧ ✦ ✧ ✦",
      "★☆★☆★",
      "⋆ ˚｡⋆୨୧˚",
      "✰✰✰",
      "⭑⭒⭑",
      "✨⭐✨",
      "🌟💫🌟",
      "☆ﾟ.*･｡ﾟ",
      "✶✷✸",
      "❂ ✺ ❉",
      "✫✬✭✮✯",
      "⁺‧₊˚ ✦",
      "─── ✦ ───",
      "━━ ★ ━━",
      ...mk("script", "Lucky.Star Shining Twinkle Stardust Galaxy Cosmos", "✦_✦ ⋆_⋆ ✧_✧"),
      ...mk("smallcaps", "ngoi.sao sao.bang ngan.ha sao.mai bau.troi dem.sao", "☆_☆ ✩_✩"),
      ...mk("bold", "Star SuperStar AllStar RockStar NightSky", "★_★ ✪_✪"),
      ...mk("superscript", "shine sparkle stellar", "✧_ ⋆_"),
    ],
    guide: [
      {
        title: "Các loại ngôi sao",
        body: [
          "★ (sao đặc) và ☆ (sao rỗng) là hai ngôi sao phổ biến nhất, hiện được trên hầu hết máy. ✦ ✧ là sao bốn cánh, hợp làm chấm trang trí. ⋆ là sao rất nhỏ, dùng để rắc quanh chữ.",
          "✩ ✪ ✫ ✬ ✭ ✮ ✯ là các biến thể trong nhóm ký hiệu trang trí (Dingbats), một số máy cũ hiển thị chúng nhỏ hoặc mảnh hơn. ⭐ 🌟 ✨ là emoji có màu cố định.",
        ],
      },
      {
        title: "Trang trí tên và bio bằng ngôi sao",
        body: [
          "Với tên game, dùng một cặp sao hai bên như ★Tên★ hoặc khung ★彡 彡★. Chữ 彡 là một bộ thủ chữ Hán, trông như vệt sao băng nên hay đi cùng ★.",
          "Với bio, dùng một đường kẻ có sao như ─── ✦ ─── để tách các dòng, hoặc ⋆｡˚☆˚｡⋆ ở đầu dòng. Không nên rắc sao giữa các chữ vì người đọc khó nhìn.",
        ],
      },
    ],
    faqs: [
      {
        q: "★彡 nghĩa là gì?",
        a: "Không có nghĩa riêng. 彡 là bộ thủ chữ Hán gồm ba nét xiên, đặt cạnh ★ trông như sao băng có đuôi, nên được dùng làm khung trang trí tên.",
      },
      {
        q: "Ngôi sao có dùng trong tên game được không?",
        a: "★ ☆ thường dễ hiện đúng hơn các biến thể ✩ ✪ ✯ và emoji ⭐. Hãy dán thử vào ô đổi tên trước khi xác nhận.",
      },
      {
        q: "Gõ ngôi sao trên máy tính thế nào?",
        a: "Trên Windows, bấm phím Windows + dấu chấm rồi chọn mục ký hiệu. Trên Mac, bấm Control + Command + Space và tìm “star”.",
      },
      FAQ_SQUARE,
    ],
    related: ["vuong-mien", "cute", "trai-tim", "bio-tiktok"],
    lastmod: "2026-12-20",
    published: true,
  },
  {
    slug: "ten-tiktok",
    keyword: "tên TikTok đẹp",
    metaTitle: "Tên TikTok đẹp: kí tự đặc biệt cho tên hiển thị TikTok",
    metaDescription:
      "Tạo tên TikTok đẹp bằng kí tự đặc biệt cho tên hiển thị: chữ viết tay, chữ nhỏ, ký hiệu. Kèm mẹo đặt ID TikTok dễ nhớ.",
    h1: "Tên TikTok đẹp với kí tự đặc biệt",
    intro:
      "Gõ tên kênh, chọn kiểu chữ rồi dán vào ô Tên trong Sửa hồ sơ. Tên hiển thị nhận chữ kiểu, còn ID TikTok chỉ dùng chữ, số, dấu chấm và gạch dưới.",
    defaultName: "Mèo Ú",
    defaultViMode: "strip",
    featuredStyles: ["script", "bold", "smallcaps"],
    defaultFrame: 0,
    games: [],
    symbolGroups: ["pho-bien", "hoa-buom", "ngoi-sao", "trai-tim"],
    samples: [
      ...mk("script", "Meo.U Ba.Gau Co.Be.Mua.Dong Gio.Lang Chi.Ca Thanh.Thanh", "✿_ ✧_✧ ♡_"),
      ...mk("bold", "Review.Dao Gaming.VN Bep.Nha.Ngoai Chu.Tiem.Banh Hoc.Cung.Toi Di.Dau.Do", "_ ★_ ✦_✦"),
      ...mk("smallcaps", "nha.co.meo chi.ban.ao tiem.hoa.nho shop.cua.na co.ba.ban.banh", "『_』 ⋆_⋆"),
      ...mk("sansBold", "Food.Notes Mini.Vlog Edit.Mode Cine.Shot Late.Night", "➤_ _"),
      ...mk("superscript", "kenh.phu acc.chinh fan.page", "Mèo.Ú._"),
      ...mk("fraktur", "Dark.Edit Moon.Child Lost.Soul Night.Owl", "☾_☽ _"),
      ...mk("italic", "Nang.Ha Mua.Thu Pho.Cu Chieu.Tim Gio.Mua", "_ ♪_"),
      ...mk("boldItalic", "Mr.Long Ms.Thao Chi.Hai Anh.Ba Be.Na", "✨_ _"),
      ...mk("circled", "Hana Momo Kuro"),
    ],
    guide: [
      {
        title: "Cách đổi tên TikTok",
        body: [
          "Copy dòng chữ bạn chọn, mở TikTok, vào Hồ sơ, bấm Sửa hồ sơ rồi chọn Tên. Giữ vào ô nhập để dán và bấm Lưu.",
          "TikTok giới hạn số lần đổi tên trong một khoảng thời gian. Nếu chưa đổi được, ứng dụng sẽ báo khi nào được đổi lại, nên hãy chọn kỹ trước khi lưu.",
        ],
      },
      {
        title: "Tên hiển thị khác ID TikTok",
        body: [
          "ID (phần sau dấu @) dùng trong đường link và tìm kiếm, chỉ gồm chữ cái không dấu, chữ số, dấu chấm và gạch dưới. Tên hiển thị là dòng chữ lớn trên hồ sơ, nhận được chữ có dấu và chữ kiểu.",
          "Chữ kiểu có thể khiến người khác khó tìm bạn bằng ô tìm kiếm. Nên để ID dễ đọc, và trong tên hiển thị giữ một phần chữ thường, ví dụ “Mèo Ú ᵏᵉⁿʰ ᵖʰᵘ”.",
        ],
      },
    ],
    faqs: [
      {
        q: "Tên TikTok có dùng chữ có dấu được không?",
        a: "Tên hiển thị nhận chữ có dấu bình thường. Riêng chữ kiểu đặc biệt không có bản có dấu, nên khi đổi kiểu trang sẽ bỏ dấu, trừ khi bạn chọn “Giữ dấu”.",
      },
      {
        q: "Vì sao tìm tên mà không ra kênh của tôi?",
        a: "Ô tìm kiếm có thể không đọc được chữ kiểu. Hãy gửi ID (@…) hoặc đường link kênh cho người khác thay vì bảo họ gõ tên.",
      },
      {
        q: "Tên TikTok khác bio TikTok thế nào?",
        a: "Tên hiện to ở đầu hồ sơ và dưới video, nên cần ngắn. Bio là dòng giới thiệu dài hơn bên dưới, xem trang Chữ đẹp cho bio TikTok trong mục “Xem thêm”.",
      },
      FAQ_SQUARE,
    ],
    related: ["bio-tiktok", "chu-nho", "cute", ""],
    lastmod: "2026-12-20",
    published: true,
  },
];
