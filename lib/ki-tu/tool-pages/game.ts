import { INVISIBLE_SPACE } from "@/lib/fancy";
import type { ToolPage } from "../types";
import { FAQ_SQUARE, mk } from "./mk";

/** Trang về tên game: Free Fire, khoảng trắng, quân đoàn, Liên Quân, tên nữ. */
export const GAME_PAGES: ToolPage[] = [
  {
    slug: "free-fire",
    keyword: "tên Free Fire đẹp",
    metaTitle: "Tên Free Fire đẹp: kí tự đặc biệt FF copy 1 chạm",
    metaDescription:
      "Tạo tên Free Fire đẹp với kí tự đặc biệt FF, khung ký hiệu và khoảng trắng tàng hình. Đếm ký tự, copy 1 chạm, miễn phí.",
    h1: "Tên Free Fire đẹp, copy 1 chạm",
    intro:
      "Gõ tên, chọn khung ký hiệu FF, bấm Copy rồi dán vào game. Có đếm ký tự và khoảng trắng tàng hình cho tên có dấu cách.",
    defaultName: "Bé Mèo",
    defaultViMode: "strip",
    featuredStyles: ["smallcaps", "script", "bold"],
    defaultFrame: 1,
    games: ["free-fire"],
    symbolGroups: ["pho-bien", "vuong-mien", "vu-khi", "trai-tim"],
    samples: [
      ...mk("smallcaps", "bao huyen meo shadow dragon killer ghost vua thanh long hoang minh", "亗_亗 ꧁_꧂ メ_メ ☠_☠"),
      ...mk("bold", "Thunder BeBo Sniper Rambo Hunter Boss", "メ_メ ツ_ツ ★_★"),
      ...mk("script", "King Queen Flash Storm Viper Wolf", "♛_♛ ⚡_⚡"),
      ...mk("fraktur", "Ghost Demon Reaper Raven Titan", "☠_☠ ঔ_ঔ"),
      ...mk("sansBold", "Headshot OneTap Booyah Rusher Clutch", "亗_ _メ"),
      ...mk("smallcaps", "tuan khang dat phuc nam hieu kien", "★彡_彡★ 『_』 乡_乡"),
    ],
    guide: [
      {
        title: "Cách đổi tên Free Fire bằng kí tự đặc biệt",
        body: [
          "Tạo tên ở trên và bấm Copy. Vào Free Fire, mở hồ sơ cá nhân, bấm biểu tượng sửa cạnh tên, giữ vào ô nhập để dán.",
          "Nhìn kỹ tên trong ô nhập. Nếu có ô vuông hoặc tên bị cắt, quay lại đổi kiểu khác rồi mới xác nhận, vì đổi tên tốn kim cương hoặc thẻ.",
        ],
      },
      {
        title: "Mẹo để tên không quá dài",
        body: [
          "Nhiều hướng dẫn ghi tên Free Fire tối đa 12 ký tự, tính cả ký hiệu trang trí. Con số này có thể thay đổi theo phiên bản, hãy xem thông báo trong game.",
          "Khung một ký hiệu như 亗 hoặc メ chỉ tốn 2 ký tự cho hai bên. Khung ★彡 彡★ tốn 4, chỉ hợp với tên từ 8 chữ trở xuống.",
        ],
      },
    ],
    faqs: [
      {
        q: "Đổi tên Free Fire có mất phí không?",
        a: "Có. Đổi tên cần kim cương hoặc Thẻ Đổi Tên. Giá có thể thay đổi, hãy xem mức hiển thị trong game trước khi xác nhận.",
      },
      {
        q: "Làm sao để tên Free Fire có dấu cách?",
        a: "Nếu game không nhận dấu cách thường, dùng nút “Khoảng trắng tàng hình” để copy một ký tự trống rồi dán vào giữa hai chữ.",
      },
      {
        q: "Copy kí tự vương miện cho tên Free Fire ở đâu?",
        a: "Chọn khung ♛ ở công cụ bên trên, hoặc mở trang Kí tự vương miện trong mục “Xem thêm” để có đủ ♛ ♚ ♕ ♔ 👑 và mẫu tên vua, nữ hoàng.",
      },
      FAQ_SQUARE,
    ],
    related: ["", "quan-doan", "khoang-trang", "ten-nu", "vuong-mien", "ten-game-nam"],
    lastmod: "2026-12-20",
    published: true,
  },
  {
    slug: "khoang-trang",
    keyword: "kí tự khoảng trắng",
    metaTitle: "Kí tự khoảng trắng: copy ký tự trống, tàng hình",
    metaDescription:
      "Copy kí tự khoảng trắng (ký tự trống, tàng hình) để đặt tên game có dấu cách. Có 6 loại để thử khi một loại bị chặn.",
    h1: "Kí tự khoảng trắng, copy 1 chạm",
    intro:
      "Bấm nút copy để lấy ký tự trống, rồi dán vào giữa hai chữ trong tên. Nếu ứng dụng không nhận, thử loại khác trong danh sách bên dưới.",
    defaultName: "Hai Chữ",
    defaultViMode: "strip",
    featuredStyles: ["smallcaps", "bold", "sansBold"],
    defaultFrame: 0,
    games: [],
    symbolGroups: ["khoang-trang", "pho-bien"],
    samples: [
      ...mk("smallcaps", "bao.anh gia.huy khanh.an quoc.bao tuan.kiet minh.quan bao.ngoc ha.my duc.anh hai.dang", "_ 亗_亗"),
      ...mk("bold", "Mr.Bin No.Name Big.Boss Lone.Wolf Dark.Moon Red.Fox Ice.Tea Old.Man Top.One Bad.Boy"),
      ...mk("sansBold", "Tra.Sua Ca.Phe Banh.Mi Bun.Bo Com.Tam Xoi.Ga Che.Buoi Pho.Bo Nem.Ran Mi.Cay"),
      ...mk("script", "My.Love Sweet.Girl Blue.Sky Good.Night Little.Star Snow.White Angel.Kiss Moon.Light Pink.Rose Sun.Flower"),
    ].map((s) => s.replaceAll(" ", INVISIBLE_SPACE)),
    guide: [
      {
        title: "6 loại khoảng trắng khác nhau thế nào?",
        body: [
          "Hangul Filler (U+3164) là loại hay được dùng để đặt tên game. Về mặt kỹ thuật nó là một chữ cái Hàn Quốc không có nét, nên nhiều ô nhập không coi nó là dấu cách. Bản nửa rộng (U+FFA0) tương tự nhưng hẹp hơn.",
          "Ô trống chữ nổi (U+2800) cũng không bị tính là dấu cách. Loại không độ rộng (U+200B) hoàn toàn không chiếm chỗ, nên không dùng để tách chữ được.",
          "Dấu cách rộng và dấu cách không ngắt vẫn thuộc nhóm dấu cách, vì vậy dễ bị ứng dụng tự xoá hơn.",
        ],
      },
      {
        title: "Cách dán ký tự trống vào tên",
        body: [
          "Gõ trước phần chữ, đặt con trỏ vào giữa rồi giữ để dán ký tự trống. Nếu dán vào ô còn trống, bạn sẽ khó biết đã dán được hay chưa vì ký tự không nhìn thấy.",
          "Các mẫu bên trên đã chèn sẵn ký tự U+3164 giữa hai chữ, bạn chỉ cần copy cả tên.",
        ],
      },
    ],
    faqs: [
      {
        q: "Copy rồi mà dán không thấy gì?",
        a: "Đúng là như vậy, vì ký tự này vô hình. Kiểm tra bằng cách dán vào giữa hai chữ: nếu hai chữ cách nhau ra là đã dán thành công.",
      },
      {
        q: "Đặt tên chỉ gồm khoảng trắng được không?",
        a: "Tuỳ ứng dụng. Nơi không cho phép sẽ báo tên không hợp lệ, khi đó bạn cần thêm ít nhất một chữ nhìn thấy được.",
      },
      {
        q: "Ký tự trống có tính vào độ dài tên không?",
        a: "Thường là có. Mỗi ký tự trống được tính như một chữ, nên hãy chừa chỗ khi tên gần chạm giới hạn.",
      },
    ],
    related: ["", "free-fire", "lien-quan", "quan-doan"],
    lastmod: "2026-12-18",
    published: true,
  },
  {
    slug: "quan-doan",
    keyword: "kí tự quân đoàn",
    metaTitle: "Kí tự quân đoàn FF: tên quân đoàn Free Fire đẹp",
    metaDescription:
      "Tạo tên quân đoàn Free Fire với kí tự đặc biệt: mẫu ngầu, hài hước, tên nhóm bạn. Gõ tên, chọn khung, copy 1 chạm.",
    h1: "Kí tự quân đoàn Free Fire đẹp",
    intro:
      "Gõ tên quân đoàn, chọn khung ký hiệu rồi copy. Bên dưới có mẫu cho quân đoàn leo hạng, nhóm bạn thân và cả tên hài hước.",
    defaultName: "Rồng Đỏ",
    defaultViMode: "strip",
    featuredStyles: ["bold", "fraktur", "smallcaps"],
    defaultFrame: 4,
    games: [],
    symbolGroups: ["vuong-mien", "vu-khi", "dau-ngoac", "pho-bien"],
    samples: [
      ...mk("bold", "RONG.DO HO.DEN BAO.LUA SOI.BAC DAI.BANG SAM.SET BAT.TU HAC.LONG", "♛_♛ ⚔_⚔"),
      ...mk("fraktur", "Dark.Legion Night.Raid Iron.Fist Blood.Moon Black.Rose Last.Stand Dead.Zone Fire.Born", "☠_☠ ⚜_⚜"),
      ...mk("smallcaps", "hoi.ban.than xom.tro to.ong lop.12a anh.em.nha gia.dinh.ff ban.cung.ban dong.doi", "『_』 【_】"),
      ...mk("sansBold", "Team.Ga.Mo Hoi.Ngu.Nuong An.Roi.Ban Thua.La.Ngu Boc.Vac.Thue Hoi.Het.Dan Nap.Lum Chay.Bo", "ツ_ツ _"),
      ...mk("script", "Viet.Nam.Team Sai.Gon.Squad Ha.Thanh Mien.Tay Song.Huong Dat.Cang Tay.Nguyen Dat.Mo", "★_★ ✦_✦"),
    ],
    guide: [
      {
        title: "Đặt tên quân đoàn sao cho dễ nhận ra?",
        body: [
          "Chọn một từ chính ngắn, từ 1 đến 3 tiếng, rồi mới thêm ký hiệu. Người khác phải đọc được tên thì mới nhớ và xin vào quân đoàn.",
          "Tên toàn ký tự lạ sẽ khó gõ để tìm. Nếu muốn tuyển thành viên, nên gửi kèm ID quân đoàn thay vì bắt mọi người gõ tên.",
        ],
      },
      {
        title: "Cho thành viên dùng chung ký hiệu",
        body: [
          "Thống nhất một ký hiệu hoặc 2–3 chữ viết tắt đặt ở đầu tên, ví dụ “RD” cho Rồng Đỏ. Cả đội vào trận sẽ nhận ra nhau ngay.",
          "Ký hiệu chung nên chỉ dài 1–3 ký tự để mỗi người còn chỗ cho tên riêng.",
        ],
      },
    ],
    faqs: [
      {
        q: "Tạo quân đoàn Free Fire có mất phí không?",
        a: "Có, game yêu cầu vàng hoặc kim cương. Mức phí có thể thay đổi, hãy xem ở màn hình tạo quân đoàn trước khi bấm xác nhận.",
      },
      {
        q: "Tên quân đoàn bị báo không hợp lệ thì sao?",
        a: "Có thể tên quá dài, đã có người dùng, hoặc chứa ký tự và từ bị cấm. Thử bỏ bớt ký hiệu trước, sau đó đổi kiểu chữ.",
      },
      FAQ_SQUARE,
    ],
    related: ["free-fire", "", "khoang-trang", "lien-quan"],
    lastmod: "2026-12-18",
    published: true,
  },
  {
    slug: "lien-quan",
    keyword: "tên Liên Quân đẹp",
    metaTitle: "Tên Liên Quân đẹp: kí tự đặc biệt LQ copy 1 chạm",
    metaDescription:
      "Tạo tên Liên Quân đẹp bằng kí tự đặc biệt, mẫu theo vị trí Rừng, Mid, Xạ thủ, Trợ thủ. Có đếm ký tự, copy 1 chạm.",
    h1: "Tên Liên Quân đẹp, copy 1 chạm",
    intro:
      "Gõ tên để xem ngay mọi kiểu chữ kèm số ký tự. Có sẵn mẫu tên theo vị trí: đi rừng, đường giữa, xạ thủ, trợ thủ và đường trên.",
    defaultName: "Đi Rừng",
    defaultViMode: "strip",
    featuredStyles: ["bold", "sansBold", "script"],
    defaultFrame: 0,
    games: ["lien-quan"],
    symbolGroups: ["ngoi-sao", "vuong-mien", "dau-ngoac", "pho-bien"],
    samples: [
      ...mk("bold", "VuaRung CuopRong BuaXanh BuaDo GankTem RungGanh TrumRung Jungle", "★_★ _"),
      ...mk("sansBold", "MidLane PhapSu OnePick SatThu DaoPho ComboChet MidGod NoDame", "✦_ _✦"),
      ...mk("script", "XaThu Carry AdcVui BanXa GiuMang Crit Penta FarmLinh", "♛_♛ _"),
      ...mk("smallcaps", "trothu support baoke camtem hoimau chongchiu giumat cungdi", "『_』 ✧_✧"),
      ...mk("fraktur", "TopLane DauSi DoDon SoloKill ChayTru Tank ThanhTru DuongTren", "⚔_⚔ _"),
      ...mk("mono", "LeoHang ChuoiWin AfkLon NguSom"),
    ],
    guide: [
      {
        title: "Cách đổi tên Liên Quân",
        body: [
          "Bạn cần Thẻ đổi tên. Thẻ có thể mua trong game hoặc nhận từ một số sự kiện. Dùng thẻ, dán tên vừa copy rồi xác nhận.",
          "Nhiều hướng dẫn ghi tên Liên Quân tối đa 12 ký tự, tính cả ký hiệu. Các mẫu tên trên trang đều nằm trong mức này.",
        ],
      },
      {
        title: "Ký hiệu nào nên thử trước?",
        body: [
          "Font trong game không có đủ mọi ký tự Unicode, nên cùng một ký hiệu có thể đẹp trên web mà thành ô vuông trong game. Hãy thử ngôi sao và ngoặc đơn giản trước.",
          "Nếu kiểu chữ bị từ chối, giữ chữ thường không dấu và chỉ thêm một ký hiệu ở đầu hoặc cuối tên.",
        ],
      },
    ],
    faqs: [
      {
        q: "Tên Liên Quân có dùng được dấu cách không?",
        a: "Nhiều hướng dẫn cho biết game không nhận dấu cách thường. Bạn có thể viết liền và in hoa đầu mỗi chữ, hoặc thử ký tự khoảng trắng tàng hình.",
      },
      {
        q: "Vì sao game báo tên chứa ký tự không hợp lệ?",
        a: "Nhà phát hành có thể chặn một số ký hiệu và từ ngữ. Bỏ dần từng ký hiệu để tìm ra ký tự bị chặn.",
      },
      {
        q: "Có mẫu tên Liên Quân hài hước không?",
        a: "Có, trang Tên game hài hước trong mục “Xem thêm” có hơn 40 tên vui như TroThuMu, VuaFeed, DeMinhGank, đều trong 12 ký tự.",
      },
      FAQ_SQUARE,
    ],
    related: ["", "free-fire", "ten-game-hai-huoc", "ten-nu", "khoang-trang"],
    lastmod: "2026-12-20",
    published: true,
  },
  {
    slug: "ten-nu",
    keyword: "tên game nữ đẹp",
    metaTitle: "Tên game nữ đẹp, dễ thương: kí tự đặc biệt copy",
    metaDescription:
      "Hơn 40 mẫu tên game nữ đẹp, dễ thương, cá tính với kí tự đặc biệt hoa, bướm, trái tim. Gõ tên bạn, copy 1 chạm.",
    h1: "Tên game nữ đẹp, dễ thương",
    intro:
      "Gõ tên của bạn để ghép với hoa và kiểu chữ viết tay, thêm bướm hay trái tim từ kho ký hiệu. Hoặc chọn nhanh một mẫu có sẵn bên dưới.",
    defaultName: "Ngọc Hân",
    defaultViMode: "strip",
    featuredStyles: ["script", "smallcaps", "superscript"],
    defaultFrame: 9,
    games: ["free-fire", "lien-quan"],
    symbolGroups: ["hoa-buom", "trai-tim", "ngoi-sao"],
    samples: [
      ...mk("script", "NgocHan ThuyLinh BaoTram KimAnh MaiChi LanAnh QuynhNhu HaVy", "✿_✿ ❀_❀"),
      ...mk("smallcaps", "thotrang meocon gaubong vitbau socnau cuncon nhimxu cao", "ʚ_ɞ ୨_୧"),
      ...mk("superscript", "keobong duahau dautay trasua banhbao suachua mochi", "♡_♡ ❀_"),
      ...mk("bold", "Queen LadyBoss Phoenix Venus Athena Luna Bella", "♛_♛ ✧_✧"),
      ...mk("fraktur", "Medusa BlackCat Witch Rose Lilith Nyx", "☾_☽ ♥_♥"),
      ...mk("script", "Daisy Lily Jasmine Violet Cherry Peach", "_❀ ♡_"),
    ],
    guide: [
      {
        title: "Gợi ý theo phong cách",
        body: [
          "Dễ thương: tên con vật hoặc món ăn như thỏ trắng, mochi, dâu tây, ghép với ʚ ɞ hoặc ♡. Nhẹ nhàng: tên thật kết hợp chữ viết tay và hoa ✿.",
          "Cá tính: tên nữ thần hoặc nhân vật huyền bí như Athena, Medusa, dùng kiểu Cổ điển với ☾ ☽ hoặc ♛.",
        ],
      },
      {
        title: "Giữ tên dễ đọc",
        body: [
          "Kiểu “Chữ nhỏ trên cao” rất xinh nhưng khó đọc trên màn hình nhỏ, nên chỉ dùng cho tên ngắn. Một cặp ký hiệu hai bên là đủ.",
          "Tránh dùng họ tên đầy đủ, ngày sinh hoặc số điện thoại trong tên game vì người lạ nhìn thấy được.",
        ],
      },
    ],
    faqs: [
      {
        q: "Ký hiệu hoa và bướm có dùng được trong game không?",
        a: "Tuỳ game. Nên thử ký hiệu đơn sắc như ✿ ❀ ♡ trước biểu tượng màu như 🦋 🌸, và luôn dán thử trước khi xác nhận.",
      },
      {
        q: "Làm sao để ghép tên hai người?",
        a: "Viết tắt hai tên và đặt trái tim ở giữa, ví dụ “AN♡MY”. Cách này ngắn nên ít khi vượt giới hạn ký tự.",
      },
      {
        q: "Tên game tiếng Anh cho con gái nên đặt thế nào?",
        a: "Chọn tên ngắn có nghĩa đẹp như Aurora (rạng đông), Stella (ngôi sao), Lyra, ghép kiểu viết tay. Trang Tên game tiếng Anh hay có thêm mẫu và giải nghĩa.",
      },
      FAQ_SQUARE,
    ],
    related: ["trai-tim", "cute", "ten-game-tieng-anh", "free-fire", "lien-quan", "bio-tiktok"],
    lastmod: "2026-12-20",
    published: true,
  },
];
