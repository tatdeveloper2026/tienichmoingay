import type { ToolPage } from "../types";
import { FAQ_SQUARE, mk } from "./mk";

/** Trang trụ + trang mạng xã hội: Facebook, TikTok, trái tim, chữ nhỏ. */
export const SOCIAL_PAGES: ToolPage[] = [
  {
    slug: "",
    keyword: "kí tự đặc biệt",
    metaTitle: "Kí tự đặc biệt: tạo chữ đẹp, ký hiệu copy 1 chạm",
    metaDescription:
      "Tạo kí tự đặc biệt, chữ kiểu và ký hiệu đẹp cho tên game, bio TikTok, Facebook. Gõ tên, chọn kiểu, copy 1 chạm. Miễn phí.",
    h1: "Kí tự đặc biệt, chữ đẹp copy 1 chạm",
    intro:
      "Gõ tên hoặc câu bất kỳ để có ngay 15 kiểu chữ đặc biệt. Thêm khung ký hiệu, bấm Copy rồi dán vào game, TikTok, Facebook hay Zalo.",
    defaultName: "Tiện Ích Mỗi Ngày",
    defaultViMode: "keep",
    featuredStyles: ["bold", "script", "smallcaps"],
    defaultFrame: 0,
    games: [],
    symbolGroups: ["pho-bien", "trai-tim", "ngoi-sao", "vuong-mien", "vu-khi", "dau-ngoac", "hoa-buom", "dau-dong"],
    samples: [
      ...mk("script", "An.Nhien Binh.Minh Hoang.Hon Mua.Ha Gio.Thu Nang.Som", "✿_✿ ☾_☽ ❀_❀"),
      ...mk("bold", "Sai.Gon Ha.Noi Da.Nang Hue Can.Tho Da.Lat", "★_★ ✦_✦"),
      ...mk("smallcaps", "xin.chao cam.on ngu.ngon co.len vui.ve binh.yen", "『_』 【_】"),
      ...mk("fraktur", "Huyen.Thoai Bong.Dem Rong.Lua Co.Dien", "♛_♛ ⚜_⚜"),
      ...mk("mono", "hello.world coffee.time good.vibes offline", "_ [_]"),
      ...mk("circled", "Love Lucky Happy Smile"),
      ...mk("sansBold", "Moi.Ngay Hom.Nay Cuoi.Tuan Mua.Xuan", "➤_ ✔_"),
      ...mk("fullwidth", "Retro Vapor Dream Wave"),
      ...mk("upsideDown", "xin.chao lon.nguoc"),
      ...mk("boldItalic", "Thanh.Xuan Ky.Niem", "❝_❞"),
    ],
    guide: [
      {
        title: "Cách tạo kí tự đặc biệt",
        body: [
          "Gõ chữ vào ô nhập, mọi kiểu chữ hiện ra ngay bên dưới. Chọn một khung ký hiệu nếu muốn, sau đó bấm Copy ở dòng bạn thích và dán vào nơi cần dùng.",
          "Muốn giữ lại để dùng sau, bấm dấu sao. Danh sách đã lưu nằm trên chính máy của bạn, không cần tài khoản.",
        ],
      },
      {
        title: "Nên chọn kiểu chữ nào?",
        body: [
          "Tên game ngắn: “Chữ nhỏ in hoa” và “In đậm” dễ đọc trên màn hình nhỏ. Bio mạng xã hội: “Viết tay” và “Đậm hiện đại” nổi bật hơn.",
          "Gạch ngang và Gạch chân thêm một dấu phụ sau mỗi chữ, nên số ký tự tăng gần gấp đôi. Hạn chế dùng ở nơi bị giới hạn độ dài.",
        ],
      },
    ],
    faqs: [
      {
        q: "Kí tự đặc biệt là gì?",
        a: "Là các ký tự Unicode trông giống chữ cái nhưng có kiểu dáng khác (đậm, nghiêng, viết tay…) hoặc là ký hiệu trang trí. Chúng copy và dán được ở hầu hết ứng dụng.",
      },
      {
        q: "Vì sao chữ có dấu tiếng Việt không đổi kiểu?",
        a: "Bộ chữ Unicode kiểu đặc biệt chỉ có chữ cái không dấu. Chọn “Bỏ dấu” để cả tên đổi kiểu đồng đều, hoặc “Giữ dấu” để giữ nguyên chữ có dấu.",
      },
      FAQ_SQUARE,
    ],
    related: [
      "free-fire",
      "lien-quan",
      "quan-doan",
      "khoang-trang",
      "ten-nu",
      "chu-in-dam-facebook",
      "bio-tiktok",
      "trai-tim",
      "chu-nho",
      "pubg",
      "roblox",
      "play-together",
      "ten-game-nam",
      "ten-game-hai-huoc",
      "ten-game-tieng-anh",
      "cute",
      "vuong-mien",
      "ngoi-sao",
      "ten-tiktok",
    ],
    lastmod: "2026-12-20",
    published: true,
  },
  {
    slug: "chu-in-dam-facebook",
    keyword: "chữ in đậm Facebook",
    metaTitle: "Chữ in đậm Facebook: viết chữ đậm, nghiêng khi đăng",
    metaDescription:
      "Tạo chữ in đậm Facebook, chữ nghiêng, gạch chân để đăng bài, bình luận, viết tiểu sử. Gõ chữ, copy rồi dán, không cần cài app.",
    h1: "Chữ in đậm Facebook",
    intro:
      "Gõ câu cần nhấn mạnh, copy bản in đậm hoặc in nghiêng rồi dán vào bài đăng, bình luận hay tiểu sử Facebook. Không cần cài ứng dụng.",
    defaultName: "Thông báo",
    defaultViMode: "strip",
    featuredStyles: ["sansBold", "bold", "italic", "underline"],
    defaultFrame: 0,
    games: [],
    symbolGroups: ["dau-dong", "duong-ke", "ngoi-sao"],
    samples: [
      ...mk(
        "sansBold",
        "THONG.BAO TUYEN.DUNG KHAI.TRUONG GIAM.GIA.50% FREESHIP SALE.CUOI.TUAN HANG.MOI.VE CON.HANG HET.HANG DAT.HANG.NGAY",
        "➤._ ★._.★",
      ),
      ...mk("bold", "Luu.y Quan.trong Dia.chi Lien.he Gio.mo.cua Bang.gia Cam.ket Uu.dai Cach.dat.hang Chinh.sach", "✔._ •._:"),
      ...mk(
        "sansItalic",
        "Xin.cam.on Hen.gap.lai Chuc.ngu.ngon Chao.buoi.sang Cuoi.tuan.vui.ve Mot.ngay.moi Nho.mai Binh.yen.nhe",
        "“_” _",
      ),
      ...mk("boldItalic", "Happy.Birthday Merry.Christmas Happy.New.Year Congratulations Thank.You Good.Luck", "✦._.✦"),
      ...mk("underline", "Xem.them Dang.ky Chi.tiet Link.ben.duoi"),
      ...mk("strike", "500K 299K Gia.cu"),
    ],
    guide: [
      {
        title: "Cách viết chữ in đậm trên Facebook",
        body: [
          "Gõ phần chữ cần in đậm vào ô nhập và bấm Copy. Mở Facebook, tạo bài viết hoặc bình luận, giữ vào ô soạn và dán.",
          "Chỉ nên in đậm tiêu đề hoặc vài từ quan trọng, phần còn lại viết chữ thường để bài dễ đọc.",
        ],
      },
      {
        title: "Lưu ý với chữ tiếng Việt",
        body: [
          "Không có bản in đậm Unicode cho các chữ như “ế” hay “ộ”. Để chữ đồng đều, trang mặc định bỏ dấu. Nếu bỏ dấu làm câu khó hiểu, hãy chọn “Giữ dấu”.",
          "Phần mềm đọc màn hình cho người khiếm thị có thể đọc sai loại chữ này, và tìm kiếm có thể không nhận ra. Hãy viết thông tin quan trọng như số điện thoại, địa chỉ bằng chữ thường.",
        ],
      },
      {
        title: "Chữ nghiêng cho Facebook và TikTok",
        body: [
          "Facebook và TikTok không có nút in nghiêng khi đăng bài hay viết bình luận. Chọn kiểu “In nghiêng”, “Nghiêng hiện đại” hoặc “Đậm nghiêng” ở công cụ bên trên, copy rồi dán là chữ giữ nguyên dáng nghiêng.",
          "Chữ nghiêng hợp với câu trích dẫn, lời cảm ơn hoặc chú thích ngắn. “Nghiêng hiện đại” không chân nên dễ đọc hơn trên điện thoại so với “In nghiêng” có chân.",
        ],
      },
    ],
    faqs: [
      {
        q: "Có đổi tên Facebook thành chữ in đậm được không?",
        a: "Facebook hạn chế ký tự lạ trong tên tài khoản, nên có thể bị từ chối. Chữ in đậm phù hợp với bài đăng, bình luận và tiểu sử.",
      },
      {
        q: "Chữ in đậm có dùng được ở Messenger và Zalo không?",
        a: "Có, vì đây là ký tự Unicode nên dán được vào hầu hết ứng dụng. Máy quá cũ có thể hiện ô vuông.",
      },
      {
        q: "Viết chữ nghiêng trên TikTok được không?",
        a: "Được, cùng cách như Facebook: copy bản in nghiêng rồi dán vào chú thích video, bình luận hoặc tiểu sử TikTok. Chữ nghiêng cũng không có bản có dấu tiếng Việt.",
      },
    ],
    related: ["", "bio-tiktok", "chu-nho", "ten-tiktok"],
    lastmod: "2026-12-20",
    published: true,
  },
  {
    slug: "bio-tiktok",
    keyword: "chữ đẹp bio TikTok",
    metaTitle: "Chữ đẹp bio TikTok: mẫu tiểu sử, ký hiệu copy nhanh",
    metaDescription:
      "Tạo chữ đẹp bio TikTok với kiểu viết tay, chữ nhỏ và ký hiệu dễ thương. Hơn 40 mẫu tiểu sử ngắn, copy 1 chạm là dán được.",
    h1: "Chữ đẹp cho bio TikTok",
    intro:
      "Gõ một dòng giới thiệu, chọn kiểu chữ rồi dán vào tiểu sử TikTok. Có sẵn mẫu ngắn cho kênh cá nhân, bán hàng, ẩm thực và du lịch.",
    defaultName: "chào bạn",
    defaultViMode: "strip",
    featuredStyles: ["script", "superscript", "smallcaps"],
    defaultFrame: 0,
    games: [],
    symbolGroups: ["hoa-buom", "dau-dong", "trai-tim", "duong-ke"],
    samples: [
      ...mk(
        "script",
        "just.be.you stay.wild dream.big keep.smiling slow.living made.with.love born.to.shine enjoy.today",
        "✧._.✧ ☁._",
      ),
      ...mk("smallcaps", "review.do.an an.sap.sai.gon quan.ngon.ha.noi nau.an.moi.ngay cafe.cuoi.tuan do.ngot.tu.lam", "♨._ ➤._"),
      ...mk("superscript", "mot.chut.binh.yen song.cham.lai yeu.doi.nhe hom.nay.vui nho.mang.nang", "❀._.❀ ♡._"),
      ...mk(
        "sansBold",
        "Link.mua.ben.duoi Nhan.tin.de.dat Ship.toan.quoc Hang.moi.moi.ngay Lien.he.hop.tac Follow.de.xem.them",
        "↓._ ✔._",
      ),
      ...mk("mono", "travel.diary film.photo study.with.me daily.vlog ootd music.lover", "[_]"),
      ...mk("italic", "di.de.tro.ve chup.anh.dao.choi bien.va.nang phuot.cuoi.tuan", "☾._"),
      ...mk("bold", "Gamer Dancer Editor Photographer Makeup Gym.Life", "•._.•"),
    ],
    guide: [
      {
        title: "Cách đổi bio TikTok",
        body: [
          "Copy dòng chữ bạn chọn, mở TikTok, vào Hồ sơ, bấm Sửa hồ sơ rồi chọn Tiểu sử. Giữ vào ô nhập để dán và bấm Lưu.",
          "Nhiều hướng dẫn ghi tiểu sử TikTok tối đa 80 ký tự, tính cả dấu cách và ký hiệu. Một số tài khoản có thể thấy giới hạn khác.",
        ],
      },
      {
        title: "Viết bio ngắn mà đủ ý",
        body: [
          "Dùng công thức hai phần: bạn làm nội dung gì, và người xem nên làm gì tiếp. Ví dụ “review đồ ăn • link quán bên dưới”.",
          "Chỉ dùng kiểu chữ đặc biệt cho một dòng. Từ khoá về chủ đề kênh nên viết chữ thường, vì tìm kiếm có thể không đọc được chữ kiểu.",
        ],
      },
    ],
    faqs: [
      {
        q: "Dùng chữ đặc biệt cho tên TikTok được không?",
        a: "Được với tên hiển thị, xem trang Tên TikTok đẹp trong mục “Xem thêm” để có mẫu riêng. Riêng ID (phần sau dấu @) chỉ dùng chữ cái, số, dấu chấm và gạch dưới.",
      },
      {
        q: "Vì sao bio bị mất xuống dòng?",
        a: "Tuỳ phiên bản ứng dụng, các dòng có thể bị gộp lại. Bạn có thể dùng ký hiệu ngăn cách như • hoặc | để tách ý.",
      },
      FAQ_SQUARE,
    ],
    related: ["ten-tiktok", "chu-nho", "trai-tim", "", "chu-in-dam-facebook"],
    lastmod: "2026-12-20",
    published: true,
  },
  {
    slug: "trai-tim",
    keyword: "kí tự trái tim",
    metaTitle: "Kí tự trái tim ♥ ♡ ღ: copy trái tim đẹp, nhiều màu",
    metaDescription:
      "Copy kí tự trái tim ♥ ♡ ღ ❥, trái tim nhiều màu và mẫu ghép tên cặp đôi. Bấm là copy, dán vào Facebook, Zalo, TikTok, game.",
    h1: "Kí tự trái tim đẹp, bấm để copy",
    intro:
      "Bấm vào trái tim bất kỳ để copy. Có trái tim đơn sắc hợp với tên game, trái tim nhiều màu cho tin nhắn và các mẫu ghép sẵn.",
    defaultName: "Yêu",
    defaultViMode: "strip",
    featuredStyles: ["script", "smallcaps", "bold"],
    defaultFrame: 0,
    games: [],
    symbolGroups: ["trai-tim", "tim-mau", "hoa-buom"],
    samples: [
      "♥♡♥",
      "♡´･ᴗ･`♡",
      "ʚ♡ɞ",
      "ʚ♥ɞ",
      "(♥ω♥)",
      "(｡♥‿♥｡)",
      "♡＾▽＾♡",
      "˚ʚ♡ɞ˚",
      "»-♡→",
      "♥[-_-]♥",
      "‿︵♡︵‿",
      "•♥•♥•♥•",
      "⋆｡♡˚",
      "❥❥❥",
      "ღღღ",
      "❦❧",
      "💕✨💕",
      "❤️‍🔥",
      "🤍🖤🤍",
      "💗💓💞",
      ...mk("script", "Love Forever My.Heart Yeu.Em Yeu.Anh Mai.Ben.Nhau Nho.Em Thuong", "♥_♥ ❥_ ღ_ღ ♡_♡"),
      ...mk("smallcaps", "an♡my huy♡linh nam♡trang tu♡vy son♡ha long♡nhi", "_ ʚ_ɞ"),
      ...mk("bold", "I♥YOU ME♥YOU BFF♥ MOM♥ DAD♥ VN♥"),
    ],
    guide: [
      {
        title: "Trái tim đơn sắc và trái tim màu",
        body: [
          "♡ ღ ❥ là ký tự văn bản, đổi màu theo chữ xung quanh. 💙 💜 🖤 là emoji có màu cố định, và mỗi hãng điện thoại vẽ hơi khác nhau.",
          "Với tên game, hãy thử nhóm đơn sắc trước vì game có thể không hiển thị emoji. Tin nhắn và mạng xã hội thì dùng nhóm nào cũng được.",
        ],
      },
      {
        title: "Ghép tên cặp đôi với trái tim",
        body: [
          "Gõ cả hai tên vào ô nhập kèm ký tự ♡ ở giữa, ví dụ “an♡my”. Phần chữ sẽ đổi kiểu, còn trái tim giữ nguyên.",
          "Nếu đặt làm tên game đôi, mỗi người có thể dùng một nửa khung: một bên “ʚ”, một bên “ɞ”.",
        ],
      },
    ],
    faqs: [
      {
        q: "Vì sao trái tim ❤ lúc đỏ lúc đen?",
        a: "Ký tự ❤ có hai dạng: văn bản và emoji. Ứng dụng tự chọn dạng hiển thị, nên cùng một ký tự có thể khác màu ở nơi khác nhau.",
      },
      {
        q: "Gõ trái tim trên máy tính thế nào?",
        a: "Trên Windows, bấm phím Windows + dấu chấm để mở bảng emoji và ký hiệu. Trên Mac, bấm Control + Command + Space.",
      },
    ],
    related: ["ten-nu", "cute", "", "bio-tiktok"],
    lastmod: "2026-12-20",
    published: true,
  },
  {
    slug: "chu-nho",
    keyword: "chữ nhỏ",
    metaTitle: "Tạo chữ nhỏ ᶜʰᵘ ⁿʰᵒ: copy chữ nhỏ trên cao, in hoa",
    metaDescription:
      "Tạo chữ nhỏ trên cao và chữ in hoa nhỏ để copy vào tên game, bio, bình luận. Gõ chữ là có ngay, kèm hơn 40 mẫu có sẵn.",
    h1: "Tạo chữ nhỏ, copy 1 chạm",
    intro:
      "Gõ chữ thường để đổi thành chữ nhỏ trên cao hoặc chữ in hoa cỡ nhỏ. Dán được vào bio, bình luận, tin nhắn và nhiều ứng dụng khác.",
    defaultName: "chữ nhỏ",
    defaultViMode: "strip",
    featuredStyles: ["superscript", "smallcaps"],
    defaultFrame: 0,
    games: [],
    symbolGroups: ["hoa-buom", "ngoi-sao", "trai-tim"],
    samples: [
      ...mk(
        "superscript",
        "xin.chao nho.xiu thi.tham im.lang buon.ngu doi.bung luoi.qua hihi huhu alo met.qua di.ngu.thoi ke.di khong.biet that.ha nho.ban",
      ),
      ...mk(
        "smallcaps",
        "nho.ma.co.vo toi.gian nhe.nhang trang.den khong.ten mot.minh chill.thoi thu.bay chu.nhat ngay.nang.dep tam.trang sau.mua",
      ),
      ...mk("superscript", "ceo admin vip pro new official fan mod", "Tên_"),
      ...mk("smallcaps", "note tip update part.one part.two the.end", "—._.—"),
    ],
    guide: [
      {
        title: "Hai loại chữ nhỏ",
        body: [
          "Chữ nhỏ trên cao (ᵃᵇᶜ) nằm ở nửa trên của dòng, hợp để ghi chú hoặc gắn chức danh sau tên, ví dụ “Tênᵛⁱᵖ”.",
          "Chữ in hoa nhỏ (ᴀʙᴄ) có hình chữ hoa nhưng thấp gần bằng chữ thường. Loại này dễ đọc hơn, phù hợp với tên game và bio.",
        ],
      },
      {
        title: "Vì sao vài chữ trông không đều?",
        body: [
          "Các chữ này được gom từ nhiều nhóm ký tự khác nhau trong Unicode, phần lớn là ký hiệu ngữ âm, nên độ cao và độ đậm có thể lệch nhau đôi chút tuỳ font.",
          "Chữ số và chữ có dấu tiếng Việt giữ cỡ bình thường khi chuyển kiểu. Hãy chọn “Bỏ dấu” để chữ đồng đều.",
        ],
      },
    ],
    faqs: [
      {
        q: "Chữ nhỏ có phải là đổi cỡ chữ không?",
        a: "Không. Đây là các ký tự khác có hình dáng nhỏ, vì vậy vẫn giữ nguyên khi dán sang ứng dụng không cho chỉnh cỡ chữ.",
      },
      {
        q: "Chữ nhỏ có giúp tên game chứa được nhiều chữ hơn không?",
        a: "Không. Mỗi chữ nhỏ vẫn tính là một ký tự, chỉ chiếm ít chỗ hơn khi nhìn.",
      },
    ],
    related: ["bio-tiktok", "", "chu-in-dam-facebook", "ten-nu"],
    lastmod: "2026-12-18",
    published: true,
  },
];
