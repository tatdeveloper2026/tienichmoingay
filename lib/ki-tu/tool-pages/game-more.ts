import type { ToolPage } from "../types";
import { FAQ_SQUARE, mk } from "./mk";

/**
 * Đợt 2 (20/12/2026) — trang game theo truy vấn Google Suggest VN:
 * PUBG, Roblox, Play Together, tên nam, tên hài hước, tên tiếng Anh.
 * Không ghi giới hạn độ dài khi không có nguồn (PUBG, Roblox, Play Together → games: []).
 */
export const GAME_MORE_PAGES: ToolPage[] = [
  {
    slug: "pubg",
    keyword: "kí tự đặc biệt PUBG",
    metaTitle: "Kí tự đặc biệt PUBG Mobile: tên PUBG đẹp, copy nhanh",
    metaDescription:
      "Tạo tên PUBG Mobile bằng kí tự đặc biệt: mẫu ngầu, tên có trái tim, gợi ý ký hiệu ít lỗi. Dán thử trước khi dùng Thẻ đổi tên.",
    h1: "Kí tự đặc biệt PUBG Mobile",
    intro:
      "Gõ tên, chọn kiểu chữ và ký hiệu rồi copy vào PUBG Mobile. Bên dưới có mẫu tên ngầu, tên có trái tim và cách thử để tên không bị báo lỗi.",
    defaultName: "Sniper",
    defaultViMode: "strip",
    featuredStyles: ["smallcaps", "bold", "fraktur"],
    defaultFrame: 1,
    games: [],
    symbolGroups: ["pho-bien", "vu-khi", "trai-tim", "khoang-trang"],
    samples: [
      ...mk("smallcaps", "sniper headshot airdrop chicken pochinki erangel miramar sanhok", "亗_亗 メ_メ ꧁_꧂"),
      ...mk("bold", "AWM Kar98 M416 Groza UMP DP28 SKS Mini14", "☠_☠ ⚔_⚔"),
      ...mk("fraktur", "Phantom Spectre Wraith Shade Revenant Banshee", "♛_♛ ⚜_⚜"),
      ...mk("sansBold", "Camper Rusher Medic Scout Looter Driver", "★_★ ⚡_⚡"),
      ...mk("script", "Honey Sweetie Cutie Angel Babe Darling", "♡_♡ ♥_ ❥_"),
      ...mk("smallcaps", "an.ga top.1 nhay.du bo.lao pan.god chao.chao", "『_』 【_】"),
      ...mk("mono", "duo squad solo tpp fpp", "[_]"),
    ],
    guide: [
      {
        title: "Cách đổi tên PUBG Mobile",
        body: [
          "Bạn cần Thẻ đổi tên. Thẻ có thể nhận từ sự kiện, phần thưởng Royale Pass hoặc mua trong cửa hàng của game. Mở Kho đồ, chọn thẻ, bấm Dùng rồi giữ vào ô nhập để dán tên đã copy.",
          "Nhìn kỹ tên trong ô nhập trước khi xác nhận. Nếu game báo tên không hợp lệ hoặc tên hiện ô vuông, quay lại đổi ký hiệu khác, vì mỗi lần đổi tên tốn một thẻ.",
        ],
      },
      {
        title: "Ký hiệu nào ít bị lỗi trong PUBG?",
        body: [
          "Chưa có danh sách ký tự hợp lệ chính thức, và độ dài tên tối đa cũng chưa có nguồn đáng tin, nên trang không hiện bộ đếm cho PUBG. Hãy thử từng ký hiệu một: nhóm chữ Hán – Nhật như 亗 メ 乡 và ngôi sao ★ là những ký hiệu được chia sẻ nhiều.",
          "Tên “khoảng trống” hay tên tàng hình không có gì bảo đảm. Game có thể xoá ký tự trống hoặc báo lỗi, nên hãy luôn giữ ít nhất một chữ nhìn thấy được trong tên.",
          "Tên có trái tim: thử trái tim đơn sắc ♡ ♥ ❥ trước. Emoji màu như 💖 có thể bị từ chối hoặc hiển thị khác với lúc bạn dán.",
        ],
      },
    ],
    faqs: [
      {
        q: "Kí tự đặc biệt PUBG hợp lệ là những ký tự nào?",
        a: "Không có danh sách chính thức. Cách chắc chắn nhất là dán tên vào ô đổi tên và xem game có báo lỗi không, rồi mới xác nhận dùng thẻ.",
      },
      {
        q: "Vì sao tên PUBG bị báo lỗi?",
        a: "Tên có thể quá dài, đã có người dùng, hoặc chứa ký tự, từ ngữ bị chặn. Bỏ dần từng ký hiệu để tìm ra ký tự gây lỗi.",
      },
      {
        q: "Tên PUBG có khoảng trống được không?",
        a: "Bạn có thể thử ký tự Hangul Filler (U+3164) trong nhóm “Các loại khoảng trắng”. Nếu game không nhận, viết liền và in hoa chữ đầu mỗi từ.",
      },
      {
        q: "Đặt tên PUBG có trái tim được không?",
        a: "Có thể, tuỳ ký hiệu. Thử ♡ hoặc ♥ đặt ở cuối tên trước, vì đây là ký tự văn bản thường được font hỗ trợ hơn emoji màu.",
      },
      FAQ_SQUARE,
    ],
    related: ["free-fire", "khoang-trang", "trai-tim", "ten-game-nam"],
    lastmod: "2026-12-20",
    published: true,
  },
  {
    slug: "roblox",
    keyword: "kí tự đặc biệt Roblox",
    metaTitle: "Kí tự đặc biệt Roblox: tên Roblox đẹp, chữ kiểu copy",
    metaDescription:
      "Chữ kiểu và kí tự đặc biệt Roblox cho phần giới thiệu, tên nhân vật trong game nhập vai, kèm ý tưởng tên tài khoản hợp lệ.",
    h1: "Kí tự đặc biệt Roblox và tên Roblox đẹp",
    intro:
      "Tạo chữ kiểu cho phần Giới thiệu hoặc tên nhân vật trong các trò nhập vai trên Roblox. Có thêm ý tưởng tên tài khoản chỉ dùng chữ, số và dấu gạch dưới.",
    defaultName: "Blox Hero",
    defaultViMode: "strip",
    featuredStyles: ["bold", "script", "smallcaps"],
    defaultFrame: 0,
    games: [],
    symbolGroups: ["ngoi-sao", "trai-tim", "hoa-buom", "dau-ngoac"],
    samples: [
      "Shadow_Ninja",
      "DarkBlade_VN",
      "IceDragon07",
      "NightWolf_99",
      "PixelKing_VN",
      "SkyRunner12",
      "TitanFist_88",
      "BloxHunter_X",
      "CuteBunny_VN",
      "MochiCat_21",
      "StarGirl08",
      "PinkBoba_VN",
      ...mk("bold", "Builder Obby.Master Speed.Run Tycoon.Boss Simulator Avatar.Art", "★_★ ✦_"),
      ...mk("script", "Brookhaven.Mom Royal.Princess Little.Angel Sweet.Dreams Fairy.Tale Bunny.Girl", "♡_♡ ✿_✿"),
      ...mk("smallcaps", "afk.farming grinding level.max boss.fight raid.team pvp.only", "『_』 【_】"),
      ...mk("fraktur", "Shadow.Lord Dark.Knight Blood.Moon Night.Hunter Ghost.Rider", "☠_☠ ⚔_⚔"),
      ...mk("sansBold", "Pet.Lover Bee.Keeper Fruit.Hunter Door.Runner Tower.Defense", "➤_ •_•"),
      ...mk("mono", "dev.mode scripting map.builder ui.design", "[_]"),
    ],
    guide: [
      {
        title: "Kí tự đặc biệt dùng được ở đâu trên Roblox?",
        body: [
          "Tên tài khoản (username) Roblox chỉ gồm chữ cái không dấu, chữ số và tối đa một dấu gạch dưới, nên không đặt được ký hiệu. 12 mẫu đầu tiên bên trên theo đúng quy tắc này, bạn có thể dùng làm ý tưởng khi tạo tài khoản.",
          "Tên hiển thị (Display Name) có quy định ký tự riêng và phải qua bộ lọc của Roblox. Phần lớn ký hiệu và chữ kiểu có thể bị từ chối, nên hãy thử trong phần cài đặt tài khoản trước khi kỳ vọng.",
          "Nơi dễ dùng chữ kiểu hơn là phần Giới thiệu trên hồ sơ và tên nhân vật trong các trò nhập vai cho phép tự đặt tên. Mỗi trò do người khác làm nên có luật riêng, và Roblox có thể thay chữ bị lọc bằng dấu #.",
        ],
      },
      {
        title: "Đặt tên Roblox cho nam, cho nữ",
        body: [
          "Tên cho nam thường ghép một từ mạnh với một con vật hoặc vũ khí, như DarkBlade, IceDragon, NightWolf. Tên cho nữ hợp với từ dễ thương như Bunny, Mochi, Boba, Star.",
          "Nếu tên đã có người dùng, thêm dấu gạch dưới, chữ VN hoặc hai chữ số bạn thích. Tránh dùng năm sinh hoặc họ tên thật vì ai cũng nhìn thấy tên tài khoản.",
        ],
      },
    ],
    faqs: [
      {
        q: "Tên tài khoản Roblox có dùng được kí tự đặc biệt không?",
        a: "Không. Tên tài khoản chỉ nhận chữ cái không dấu, chữ số và một dấu gạch dưới. Kí tự đặc biệt chỉ có thể thử ở tên hiển thị, phần giới thiệu hoặc trong từng trò chơi.",
      },
      {
        q: "Vì sao chữ của tôi bị thay bằng dấu #?",
        a: "Roblox lọc chữ để bảo vệ người chơi. Chữ kiểu, ký hiệu lạ hoặc từ bị nghi ngờ có thể bị ẩn thành dấu #. Hãy dùng chữ thường nếu nội dung quan trọng.",
      },
      {
        q: "Đổi tên hiển thị Roblox có mất phí không?",
        a: "Roblox giới hạn số lần đổi tên hiển thị trong một khoảng thời gian, còn đổi tên tài khoản thì tốn Robux. Mức cụ thể có thể thay đổi, hãy xem trong phần cài đặt tài khoản.",
      },
      {
        q: "Tên nhân vật trong Brookhaven dùng chữ kiểu được không?",
        a: "Tuỳ trò chơi. Một số trò nhập vai cho phép tự đặt tên trên đầu nhân vật, nhưng vẫn qua bộ lọc của Roblox. Dán thử một mẫu ngắn để xem có hiện đúng không.",
      },
      FAQ_SQUARE,
    ],
    related: ["ten-game-tieng-anh", "ten-game-nam", "cute", "ngoi-sao"],
    lastmod: "2026-12-20",
    published: true,
  },
  {
    slug: "play-together",
    keyword: "kí tự đặc biệt Play Together",
    metaTitle: "Kí tự đặc biệt Play Together: tên đẹp, nơ, chữ nhỏ",
    metaDescription:
      "Tạo tên Play Together đẹp với kí tự đặc biệt: nơ, ngôi sao, chữ nhỏ, khoảng trống. Có mẫu dễ thương, copy 1 chạm rồi dán thử.",
    h1: "Kí tự đặc biệt Play Together",
    intro:
      "Gõ tên nhân vật, chọn chữ nhỏ hoặc chữ viết tay rồi thêm nơ, ngôi sao. Tên hiện trên đầu nhân vật nên hãy chọn kiểu ngắn, dễ đọc.",
    defaultName: "Bé Thỏ",
    defaultViMode: "strip",
    featuredStyles: ["superscript", "smallcaps", "script"],
    defaultFrame: 12,
    games: [],
    symbolGroups: ["hoa-buom", "ngoi-sao", "trai-tim", "khoang-trang"],
    samples: [
      ...mk("superscript", "be.tho meo.mun cau.ca bat.bo trong.rau nuoi.meo", "🎀_ _🎀 ⋆_⋆"),
      ...mk("smallcaps", "dao.kaia nha.xinh tiem.banh ban.ca vua.cau.ca nong.dan.nho", "🎀_🎀 ✩_✩"),
      ...mk("script", "Bunny Kitty Mochi Peachy Honey Candy Lolly", "ʚ_ɞ ♡_♡ ✿_"),
      ...mk("sansBold", "Fisher Bug.Catcher Farmer Chef Miner Gardener", "★_★ ☆_☆"),
      ...mk("superscript", "bunny.girl soft.boy cute.boy sleepy.cat", "♡_ ⋆｡°_"),
      ...mk("smallcaps", "bong.bay may.hong sao.bang trang.khuyet keo.ngot nang.mai", "⋆_⋆ ☁_☁"),
      ...mk("bold", "Mr.Cat Mrs.Bear Lil.Duck Baby.Fox Tiny.Owl Mini.Pig", "🎀_ _⭐"),
      ...mk("fullwidth", "Kawaii Pastel Dreamy"),
    ],
    guide: [
      {
        title: "Cách đặt tên Play Together bằng kí tự đặc biệt",
        body: [
          "Tạo tên ở trên và bấm Copy. Trong Play Together, tìm mục đổi tên ở phần hồ sơ hoặc thông tin nhân vật (vị trí có thể khác nhau giữa các phiên bản), giữ vào ô nhập để dán.",
          "Game có thể thu phí khi đổi tên. Hãy xem thông báo trong game và dán thử để chắc tên hiển thị đúng trước khi xác nhận.",
        ],
      },
      {
        title: "Nơ, ngôi sao, chữ nhỏ trên đầu nhân vật",
        body: [
          "Tên nhân vật hiện phía trên đầu khi gặp người chơi khác. Chữ nhỏ trên cao (ᵃᵇᶜ) trông xinh nhưng khó đọc nếu tên dài, còn chữ nhỏ in hoa (ᴀʙᴄ) dễ đọc hơn. Đây là ký tự Unicode có hình nhỏ, không phải chỉnh cỡ chữ trong game.",
          "Nơ 🎀 và ngôi sao ⭐ là emoji, game có thể không hiển thị hoặc không cho dùng. Nếu bị từ chối, đổi sang ký hiệu đơn sắc như ʚ ɞ, ✩, ⋆.",
          "Muốn có dấu cách hay khoảng trống mà game không nhận dấu cách thường, hãy thử từng loại trong nhóm “Các loại khoảng trắng”. Không có loại nào được bảo đảm chạy.",
        ],
      },
    ],
    faqs: [
      {
        q: "Play Together có nhận dấu cách trong tên không?",
        a: "Chưa có thông tin chính thức. Nếu dấu cách thường bị xoá, thử ký tự Hangul Filler (U+3164) ở giữa hai chữ, hoặc viết liền và in hoa chữ đầu.",
      },
      {
        q: "Làm sao để có chữ nhỏ trên đầu nhân vật?",
        a: "Chọn kiểu “Chữ nhỏ trên cao” hoặc “Chữ nhỏ in hoa” ở công cụ bên trên rồi copy. Mỗi chữ nhỏ vẫn tính là một ký tự như chữ thường.",
      },
      {
        q: "Copy ký hiệu nơ 🎀 ở đâu?",
        a: "Bấm 🎀 trong nhóm “Hoa, bướm, dễ thương” hoặc copy một mẫu có nơ bên trên. Nếu game hiện ô vuông, thay bằng ʚ ɞ.",
      },
      FAQ_SQUARE,
    ],
    related: ["cute", "chu-nho", "khoang-trang", "ngoi-sao"],
    lastmod: "2026-12-20",
    published: true,
  },
  {
    slug: "ten-game-nam",
    keyword: "tên game hay cho nam",
    metaTitle: "Tên game hay cho nam: tên ngầu, chất, kí tự đặc biệt",
    metaDescription:
      "Hơn 40 tên game hay cho nam: ngầu, lạnh lùng, chất chơi, kèm kí tự đặc biệt. Hợp với Free Fire, Liên Quân. Copy 1 chạm.",
    h1: "Tên game hay cho nam, ngầu và chất",
    intro:
      "Chọn một mẫu tên ngầu hoặc gõ tên của bạn để ghép với ký hiệu sát thủ, rồng, vương miện. Mẫu nào cũng ngắn, vừa tên Free Fire và Liên Quân.",
    defaultName: "Hắc Long",
    defaultViMode: "strip",
    featuredStyles: ["fraktur", "bold", "smallcaps"],
    defaultFrame: 5,
    games: ["free-fire", "lien-quan"],
    symbolGroups: ["vu-khi", "vuong-mien", "pho-bien", "dau-ngoac"],
    samples: [
      ...mk("fraktur", "HacLong BachHo ThanChet AcMa TuThan BongMa", "☠_☠ ⚔_⚔ メ_メ"),
      ...mk("bold", "LanhLung CoDoc VoTinh LangTu SatThu", "亗_亗 _メ"),
      ...mk("smallcaps", "khoi bao vinh trung thinh duy son lam", "乡_乡 ꧁_꧂ 『_』"),
      ...mk("sansBold", "Venom Blaze Frost Rogue Fang Cobra", "⚡_⚡ ☬_☬"),
      ...mk("script", "Alpha Sigma Omega Zeus Ares Loki", "♛_ _♛"),
      ...mk("mono", "No1 TopVN ProMax OnlyMe", "[_]"),
      ...mk("smallcaps", "kiemkhach daohiep dakiem hiepsi", "⚔_ _⚔"),
      ...mk("fraktur", "Hades Kratos", "♚_♚"),
    ],
    guide: [
      {
        title: "Gợi ý tên game cho nam theo phong cách",
        body: [
          "Ngầu, bóng tối: Hắc Long, Tử Thần, Ác Ma, ghép với ☠ hoặc ⚔. Lạnh lùng: Lãnh Lùng, Cô Độc, Vô Tình, hợp với khung メ hoặc 亗.",
          "Thần thoại: Zeus, Ares, Hades, Loki, dùng kiểu Cổ điển hoặc Viết tay cho ra chất cổ. Kiếm hiệp: Kiếm Khách, Đao Hiệp, Hiệp Sĩ với ⚔ ở một bên.",
          "Game có thể không nhận dấu cách, nên các mẫu được viết liền và in hoa chữ đầu mỗi tiếng. Cần dấu cách thật thì xem trang khoảng trắng tàng hình.",
        ],
      },
      {
        title: "Chọn độ dài và tránh tên bị từ chối",
        body: [
          "Nhiều hướng dẫn ghi tên Free Fire và Liên Quân tối đa 12 ký tự, tính cả ký hiệu, nhưng chưa có xác nhận chính thức. Bộ đếm bên trên dùng mức này, và mọi mẫu trên trang đều nằm trong 12 ký tự.",
          "Tránh từ tục, tên xúc phạm người khác hoặc tên giả làm quản trị viên. Nhà phát hành có thể chặn những tên này hoặc yêu cầu bạn đổi tên.",
        ],
      },
    ],
    faqs: [
      {
        q: "Tên game ngầu cho nam nên dài bao nhiêu?",
        a: "Ngắn là dễ nhớ: một từ chính 4–8 chữ cái cộng một cặp ký hiệu là vừa đẹp, lại không vượt giới hạn ký tự của đa số game.",
      },
      {
        q: "Tên có dấu tiếng Việt dùng được không?",
        a: "Chữ thường có dấu thì nhiều game nhận. Nhưng kiểu chữ đặc biệt không có bản có dấu, nên trang mặc định bỏ dấu để cả tên đổi kiểu đồng đều.",
      },
      {
        q: "Có mẫu tên game cho con gái không?",
        a: "Có, xem trang Tên game nữ đẹp trong mục “Xem thêm kí tự đặc biệt” bên dưới, với mẫu dễ thương, cá tính và ký hiệu hoa, bướm.",
      },
      FAQ_SQUARE,
    ],
    related: ["free-fire", "lien-quan", "vuong-mien", "ten-game-hai-huoc", "ten-nu"],
    lastmod: "2026-12-20",
    published: true,
  },
  {
    slug: "ten-game-hai-huoc",
    keyword: "tên game hài hước",
    metaTitle: "Tên game hài hước, bựa: tên Liên Quân, Free Fire hài",
    metaDescription:
      "Hơn 40 tên game hài hước, bựa mà không tục cho Liên Quân, Free Fire và game khác. Ghép kí tự đặc biệt, copy 1 chạm.",
    h1: "Tên game hài hước, bựa nhưng không tục",
    intro:
      "Tên vui giúp đồng đội nhớ bạn ngay từ trận đầu. Chọn mẫu có sẵn hoặc gõ tên của bạn, thêm ký hiệu rồi copy dán vào game.",
    defaultName: "Gà Mờ",
    defaultViMode: "strip",
    featuredStyles: ["sansBold", "bold", "smallcaps"],
    defaultFrame: 5,
    games: ["lien-quan", "free-fire"],
    symbolGroups: ["pho-bien", "dau-ngoac", "trai-tim"],
    samples: [
      ...mk("sansBold", "ChoiNhuGa TrumFeed ChayLaChinh BanTrat ToiDiDauDay DiCauCa", "_ ツ_ツ"),
      ...mk("bold", "MeGoiVeAn ChuaLamBTVN MatWifi DangNapCard HetPin3%"),
      ...mk("smallcaps", "nobita.ff anh.ba.khia bac.hai.lua co.ba.sg chu.ba.dao ong.ngoai.ff"),
      ...mk("bold", "NoobPro LagMaiThoi PingDo WifiHang TayLuoi", "ツ_ツ _"),
      ...mk("script", "AnXongNgu TamThoiAFK ChillThoi VuiLaChinh ThuaKoSao", "_♡"),
      ...mk("fraktur", "SatThuGa ThanGa VuaFeed TrumAFK", "☠_☠"),
      ...mk("mono", "BotThat NotABot Loading AFK5Phut", "[_]"),
      ...mk("italic", "MeDangGoi AnComChua BuonNguQua DeMinhGank TroThuMu HocXongChoi"),
    ],
    guide: [
      {
        title: "Đặt tên hài mà không bị chặn",
        body: [
          "Tên hài hay nhất là tự giễu bản thân: gà mờ, chuyên feed, mạng lag, mẹ gọi về ăn cơm. Đồng đội cười mà không ai thấy bị xúc phạm.",
          "Tránh từ tục, tên người thật, tên nhắm vào người khác hoặc giả làm quản trị viên. Game lọc từ nhạy cảm, tên vi phạm có thể bị từ chối hoặc bị yêu cầu đổi.",
          "Viết liền và in hoa chữ đầu mỗi tiếng để dễ đọc, ví dụ “ChoiNhuGa”. Cách này cũng tránh được lỗi game không nhận dấu cách.",
        ],
      },
      {
        title: "Đổi tên Liên Quân, Free Fire",
        body: [
          "Liên Quân cần Thẻ đổi tên, Free Fire cần kim cương hoặc Thẻ Đổi Tên. Copy tên, dán vào ô đổi tên và xem trước rồi mới xác nhận.",
          "Nhiều hướng dẫn ghi tên hai game này tối đa 12 ký tự, chưa có xác nhận chính thức. Mọi mẫu trên trang đều trong mức này, bộ đếm bên trên giúp bạn kiểm tra tên tự gõ.",
        ],
      },
    ],
    faqs: [
      {
        q: "Tên Liên Quân hài hước có bị cấm không?",
        a: "Tên hài không bị cấm chỉ vì hài. Thứ bị chặn là từ tục, xúc phạm hoặc vi phạm quy định của nhà phát hành, nên hãy giữ tên vui mà lịch sự.",
      },
      {
        q: "Tên hài có dấu tiếng Việt được không?",
        a: "Chữ thường có dấu thì thường dùng được. Nếu muốn đổi kiểu chữ, hãy bỏ dấu vì kiểu chữ đặc biệt không có bản có dấu.",
      },
      {
        q: "Tên hài cho cả nhóm, quân đoàn?",
        a: "Xem trang Kí tự quân đoàn trong mục “Xem thêm” bên dưới, có riêng một nhóm mẫu tên hài cho quân đoàn và hội bạn.",
      },
      FAQ_SQUARE,
    ],
    related: ["lien-quan", "free-fire", "quan-doan", "ten-game-nam"],
    lastmod: "2026-12-20",
    published: true,
  },
  {
    slug: "ten-game-tieng-anh",
    keyword: "tên game tiếng Anh hay",
    metaTitle: "Tên game tiếng Anh hay, ý nghĩa: kèm kí tự đặc biệt",
    metaDescription:
      "Hơn 40 tên game tiếng Anh hay, ngắn, có ý nghĩa, kèm giải nghĩa và kí tự đặc biệt. Cho nam, nữ, mọi game. Copy 1 chạm.",
    h1: "Tên game tiếng Anh hay, có ý nghĩa",
    intro:
      "Tên tiếng Anh ngắn, dễ đọc và không phải bỏ dấu. Chọn mẫu có sẵn, xem nghĩa ở phần hướng dẫn, hoặc gõ tên bạn thích để đổi kiểu chữ.",
    defaultName: "Nova",
    defaultViMode: "keep",
    featuredStyles: ["script", "bold", "sansBold"],
    defaultFrame: 0,
    games: ["free-fire", "lien-quan"],
    symbolGroups: ["ngoi-sao", "vuong-mien", "pho-bien"],
    samples: [
      ...mk("bold", "Valor Maverick Zenith Apex Orion Atlas Ember Onyx", "_ ⚔_ ✦_✦"),
      ...mk("sansBold", "Vortex Eclipse Nomad Ronin Wanderer Kaiser", "♛_ _"),
      ...mk("script", "Aurora Serenity Celeste Stella Iris Hazel Ivy Willow", "✿_ _ ✧_✧"),
      ...mk("script", "Elara Lyra Aria Nova Seraphina", "♡_♡"),
      ...mk("smallcaps", "daydream midnight starlight silence unknown nobody nameless solitude", "_ ☾_ ⋆_⋆"),
      ...mk("mono", "Infinity Forever Paradox Enigma", "[_]"),
      ...mk("boldItalic", "Lucky Brave Wild Free"),
    ],
    guide: [
      {
        title: "Nghĩa của các tên tiếng Anh trên trang",
        body: [
          "Cho nam: Valor là lòng dũng cảm. Maverick là người độc lập, không theo số đông. Zenith và Apex là đỉnh cao. Ronin là samurai không có chủ, hợp người hay chơi một mình. Nomad và Wanderer là người lang thang. Ember là than hồng, Onyx là đá mã não đen.",
          "Cho nữ: Aurora là rạng đông. Serenity là sự bình yên. Celeste là thuộc về bầu trời. Stella và Nova đều gắn với ngôi sao. Lyra là chòm sao Thiên Cầm. Willow là cây liễu, Hazel là cây phỉ, Ivy là dây thường xuân.",
          "Bí ẩn, độc lạ: Daydream là mơ mộng. Nameless là không tên. Solitude là sự cô độc. Enigma là điều bí ẩn, Paradox là nghịch lý, Infinity là vô tận.",
        ],
      },
      {
        title: "Mẹo đặt tên tiếng Anh dễ nhớ",
        body: [
          "Chọn từ 4–8 chữ cái, đọc lên được ngay. Tên ngắn còn chỗ cho một cặp ký hiệu mà không vượt giới hạn ký tự của game.",
          "Tên phổ biến như King hay Shadow thường đã có người dùng. Thêm một ký hiệu, chữ VN hoặc hai chữ số là có tên riêng. Tránh lấy nguyên tên thương hiệu hoặc người nổi tiếng.",
        ],
      },
    ],
    faqs: [
      {
        q: "Tên tiếng Anh có cần bỏ dấu không?",
        a: "Không. Tên tiếng Anh không có dấu nên mọi kiểu chữ đều đổi được trọn vẹn, đây là lý do nhiều người chọn tên tiếng Anh cho game.",
      },
      {
        q: "Game báo tên đã có người dùng thì làm sao?",
        a: "Thêm ký hiệu ở đầu hoặc cuối, đổi sang kiểu chữ khác, hoặc ghép thêm một từ ngắn như “Nova.VN”. Mỗi kiểu chữ là ký tự khác nên thường không bị trùng.",
      },
      {
        q: "Tên tiếng Anh cho nữ nên chọn kiểu chữ nào?",
        a: "Kiểu “Viết tay” kèm ✿ hoặc ♡ hợp với tên như Aurora, Stella, Lyra. Muốn dễ đọc hơn thì dùng “Chữ nhỏ in hoa”.",
      },
      FAQ_SQUARE,
    ],
    related: ["ten-game-nam", "ten-nu", "roblox", "ngoi-sao"],
    lastmod: "2026-12-20",
    published: true,
  },
];
