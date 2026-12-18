import type { FaqItem, SeoBlock } from "@/components/layout/Sections";

/**
 * Editorial SEO content per tool. Written for readers first: each
 * block answers a real question about that tool, with no keyword
 * stuffing and no placeholder text presented as real content.
 */

export const LICH_AM_SEO: SeoBlock[] = [
  {
    heading: "Lịch âm là gì?",
    paragraphs: [
      "Lịch âm Việt Nam là lịch âm dương kết hợp: tháng bắt đầu vào ngày sóc (trăng non), còn năm được giữ đồng bộ với chu kỳ mùa bằng tháng nhuận khi cần. Vì tính theo múi giờ UTC+7, lịch âm Việt Nam đôi khi lệch một ngày so với lịch Trung Quốc (UTC+8) ở những mốc sóc rơi gần nửa đêm.",
      "Trên trang này, ngày âm được tính trực tiếp bằng thuật toán thiên văn cho múi giờ Việt Nam, không dùng dữ liệu mẫu. Bạn có thể tra cứu từ năm 1900 đến 2100.",
    ],
  },
  {
    heading: "Cách xem lịch âm hôm nay",
    paragraphs: [
      "Thẻ âm lịch ở đầu trang hiển thị ngày, tháng, năm âm lịch của hôm nay kèm Can Chi ngày, tiết khí hiện tại và các giờ hoàng đạo. Mỗi ô trong lịch tháng gồm ngày dương, ngày âm nhỏ góc phải (dạng ngày/tháng ở mùng 1), Can Chi của ngày, tên lễ/sự kiện chữ đỏ khi có và chấm hoàng đạo/hắc đạo tham khảo theo 12 thần trực nhật (Thanh Long, Minh Đường, Kim Quỹ, Bảo Quang, Ngọc Đường, Tư Mệnh là hoàng đạo).",
      "Bấm vào bất kỳ ngày nào trong lịch tháng để xem chi tiết: Can Chi ngày, tháng, năm, ngũ hành nạp âm, ngày hoàng đạo/hắc đạo (tên thần trực nhật), trực, tiết khí, giờ hoàng đạo và giờ hắc đạo.",
    ],
  },
  {
    heading: "Cách đổi ngày âm sang ngày dương",
    paragraphs: [
      "Để đổi một ngày âm cụ thể (ví dụ ngày giỗ, ngày sinh âm lịch) sang ngày dương, hãy dùng công cụ Đổi Ngày Âm Dương. Công cụ xử lý cả tháng nhuận và báo lỗi nếu ngày âm không tồn tại, chẳng hạn ngày 30 của tháng thiếu chỉ có 29 ngày.",
    ],
  },
  {
    heading: "Ý nghĩa ngày rằm và mùng 1",
    paragraphs: [
      "Mùng 1 là ngày đầu tháng âm lịch, rằm là ngày 15 — thời điểm trăng tròn. Đây là hai mốc cúng lễ, ăn chay và sinh hoạt tâm linh quen thuộc của người Việt. Trang Ngày Rằm & Mùng 1 liệt kê sẵn 12 mốc sắp tới quy đổi sang ngày dương để bạn tiện sắp xếp.",
    ],
  },
  {
    heading: "Lịch âm và các ngày lễ truyền thống Việt Nam",
    paragraphs: [
      "Hầu hết lễ truyền thống Việt Nam cố định theo lịch âm: Tết Nguyên Đán (1/1), Rằm tháng Giêng (15/1), Giỗ Tổ Hùng Vương (10/3), Tết Đoan Ngọ (5/5), Vu Lan (15/7), Trung Thu (15/8) và Ông Táo về trời (23/12). Các ngày này được đánh dấu chấm đỏ trong lịch tháng và ghi rõ trong thẻ chi tiết ngày.",
    ],
  },
];

export const LICH_AM_FAQ: FaqItem[] = [
  {
    question: "Lịch âm hôm nay là ngày bao nhiêu?",
    answer:
      "Ngày âm hôm nay hiển thị ngay ở thẻ âm lịch đầu trang, tính theo múi giờ Việt Nam (UTC+7) và tự cập nhật mỗi ngày.",
  },
  {
    question: "Lịch âm và lịch dương khác nhau như thế nào?",
    answer:
      "Lịch dương (Gregorian) bám theo chu kỳ Trái Đất quay quanh Mặt Trời nên các mùa cố định theo tháng. Lịch âm Việt Nam bám theo chu kỳ Mặt Trăng cho từng tháng và chèn tháng nhuận để năm âm không lệch khỏi mùa, vì vậy ngày lễ âm lịch mỗi năm rơi vào ngày dương khác nhau.",
  },
  {
    question: "Làm thế nào để đổi ngày âm sang ngày dương?",
    answer:
      "Dùng công cụ Đổi Ngày Âm Dương trên website: nhập ngày, tháng, năm âm lịch (đánh dấu tháng nhuận nếu có) để nhận ngày dương tương ứng, hoặc đổi ngược lại từ dương sang âm.",
  },
  {
    question: "Lịch âm Việt Nam được tính theo múi giờ nào?",
    answer:
      "Theo múi giờ UTC+7 của Việt Nam. Đây là điểm khác biệt quan trọng so với lịch Trung Quốc (UTC+8) và là lý do Tết Việt Nam có vài năm lệch một ngày so với Tết Trung Quốc.",
  },
  {
    question: "Có thể xem lịch âm các năm trước và năm sau không?",
    answer:
      "Có. Lịch tháng tra cứu được từ năm 1900 đến 2100 bằng nút chuyển tháng hoặc ô chọn tháng, năm. Trang Lịch Âm Theo Năm tổng hợp trọn một năm âm lịch kèm bảng tháng, ngày Tết và tháng nhuận.",
  },
];

export const NGAY_TOT_SEO: SeoBlock[] = [
  {
    heading: "Ngày tốt được xác định như thế nào?",
    paragraphs: [
      "Trang này chỉ liệt kê ngày hoàng đạo, tức ngày do một trong 6 thần tốt trực nhật (Thanh Long, Minh Đường, Kim Quỹ, Bảo Quang, Ngọc Đường, Tư Mệnh). 12 thần luân phiên theo chi ngày, điểm khởi đầu phụ thuộc tháng âm lịch, giống cách các trang lịch vạn niên phổ biến ở Việt Nam đang dùng.",
      "Trong các ngày hoàng đạo, điểm số được chấm theo trực ngày — hệ thống 12 trực (Kiến, Trừ, Mãn, Bình, Định, Chấp, Phá, Nguy, Thành, Thu, Khai, Bế) luân chuyển theo quan hệ giữa chi ngày và chi tháng tiết khí. Mỗi mục đích (cưới hỏi, khai trương, động thổ, xuất hành, ký kết) ưu tiên các trực khác nhau, và điểm số cùng lý do được hiển thị minh bạch cho từng ngày.",
      "Đây là cách tham khảo phổ biến trong văn hóa chọn ngày của người Việt, không phải kết luận khoa học. Với việc quan trọng, bạn nên kết hợp thêm yếu tố thực tế như thời tiết, lịch trình của gia đình và đối tác.",
    ],
  },
  {
    heading: "Giờ hoàng đạo là gì?",
    paragraphs: [
      "Mỗi ngày có 6 giờ hoàng đạo (giờ tốt) và 6 giờ hắc đạo (giờ xấu) luân phiên theo chi ngày. Khi đã chọn được ngày, ưu tiên khởi sự vào giờ hoàng đạo của ngày đó; danh sách giờ kèm khung giờ cụ thể hiển thị ngay trong kết quả tra cứu.",
    ],
  },
];

export const NGAY_TOT_FAQ: FaqItem[] = [
  {
    question: "Điểm ngày tốt trên trang này có đáng tin không?",
    answer:
      "Ngày được chọn phải là ngày hoàng đạo; điểm số được tính minh bạch từ trực ngày theo lịch vạn niên và hiển thị kèm lý do, để bạn tự cân nhắc. Đây là thông tin tham khảo văn hóa, không phải đảm bảo kết quả cho bất kỳ sự việc nào.",
  },
  {
    question: "Ngày trực Phá, trực Bế có nên tránh tuyệt đối không?",
    answer:
      "Theo quan niệm vạn niên, trực Phá và trực Bế thường không hợp khởi sự việc lớn. Tuy nhiên nhiều việc vẫn diễn ra bình thường vào các ngày này; nếu không đổi được lịch, chọn giờ hoàng đạo trong ngày là cách dung hòa phổ biến.",
  },
];

export const DOI_NGAY_SEO: SeoBlock[] = [
  {
    heading: "Khi nào cần đổi ngày âm dương?",
    paragraphs: [
      "Đổi ngày âm sang dương thường dùng để xác định ngày giỗ, ngày sinh nhật theo âm lịch, ngày lễ truyền thống trong một năm cụ thể. Đổi ngược từ dương sang âm giúp biết một ngày dương bất kỳ rơi vào ngày âm nào, có phải rằm hay mùng 1 hay không.",
      "Công cụ xử lý đúng tháng nhuận: những năm âm lịch có 13 tháng, bạn cần đánh dấu tháng nhuận khi nhập để kết quả không lệch một tháng. Ngày âm không tồn tại (như 30 của tháng thiếu) sẽ được báo lỗi rõ ràng thay vì cho kết quả sai.",
    ],
  },
];

export const DOI_NGAY_FAQ: FaqItem[] = [
  {
    question: "Tháng nhuận là gì và khi nào phải đánh dấu?",
    answer:
      "Khoảng 2–3 năm một lần, năm âm lịch có thêm một tháng nhuận lặp lại số của tháng trước. Nếu ngày âm của bạn thuộc tháng nhuận đó, hãy bật tùy chọn tháng nhuận; công cụ sẽ báo năm bạn chọn nhuận tháng mấy.",
  },
  {
    question: "Kết quả đổi ngày có chính xác cho năm xa không?",
    answer:
      "Công cụ tính bằng thuật toán thiên văn cho múi giờ UTC+7 và tra cứu được từ năm 1900 đến 2100, khớp với lịch vạn niên Việt Nam trong khoảng này.",
  },
];

export const DEM_NGUOC_SEO: SeoBlock[] = [
  {
    heading: "Tết Nguyên Đán được xác định như thế nào?",
    paragraphs: [
      "Tết Nguyên Đán là mùng 1 tháng Giêng âm lịch, tức ngày sóc đầu tiên của năm âm lịch mới theo múi giờ Việt Nam. Vì năm âm lịch dài 354 hoặc 384 ngày, ngày Tết dương lịch dao động từ cuối tháng 1 đến giữa tháng 2.",
      "Đồng hồ đếm ngược trên trang này tính tới 00:00 ngày mùng 1 Tết theo giờ Việt Nam và tự chuyển sang Tết năm sau khi giao thừa đã qua.",
    ],
  },
];

export const DEM_NGUOC_FAQ: FaqItem[] = [
  {
    question: "Ông Táo về trời là ngày nào?",
    answer:
      "Ngày 23 tháng Chạp âm lịch, khoảng một tuần trước mùng 1 Tết. Mốc này hiển thị trong lộ trình chuẩn bị Tết trên trang.",
  },
  {
    question: "Vì sao Tết Việt Nam có năm lệch Tết Trung Quốc?",
    answer:
      "Vì hai nước tính lịch theo múi giờ khác nhau (Việt Nam UTC+7, Trung Quốc UTC+8). Khi thời điểm sóc rơi vào khoảng chênh lệch đó, mùng 1 của hai nước lệch nhau một ngày, kéo theo cả tháng hoặc cả Tết lệch theo.",
  },
];

export const TINH_SO_NGAY_SEO: SeoBlock[] = [
  {
    heading: "Tính số ngày giữa hai mốc để làm gì?",
    paragraphs: [
      "Công cụ đếm khoảng cách giữa hai ngày theo ngày, tuần và tháng, đồng thời cho biết mỗi mốc tương ứng ngày âm lịch và Can Chi nào — hữu ích khi đếm ngược sự kiện, tính tuổi, hạn hợp đồng hoặc số ngày còn lại tới Tết, rằm, mùng 1.",
      "Tùy chọn tính cả hai đầu mốc cộng thêm 1 ngày, phù hợp khi bạn muốn đếm trọn cả ngày bắt đầu và ngày kết thúc.",
    ],
  },
];

export const TINH_SO_NGAY_FAQ: FaqItem[] = [
  {
    question: "Số ngày làm việc được tính như thế nào?",
    answer:
      "Ngày làm việc được đếm từ thứ hai đến thứ sáu trong khoảng đã chọn, chưa trừ ngày lễ. Nếu khoảng của bạn chứa kỳ nghỉ lễ dài, hãy trừ thêm thủ công.",
  },
];

export const CAN_CHI_SEO: SeoBlock[] = [
  {
    heading: "Can Chi là gì?",
    paragraphs: [
      "Can Chi kết hợp 10 thiên can (Giáp, Ất, Bính, Đinh, Mậu, Kỷ, Canh, Tân, Nhâm, Quý) với 12 địa chi (Tý đến Hợi) tạo thành chu kỳ 60 hoa giáp. Hệ thống này dùng để gọi tên năm, tháng, ngày và giờ trong lịch vạn niên; mỗi tổ hợp còn gắn với một ngũ hành nạp âm như Hải Trung Kim hay Thiên Hà Thủy.",
      "Trang này tra Can Chi theo ngày, tháng, năm, giờ và theo năm sinh, kèm bảng 60 hoa giáp đầy đủ. Nội dung mang tính tham khảo văn hóa.",
    ],
  },
];

export const CAN_CHI_FAQ: FaqItem[] = [
  {
    question: "Năm sinh tính theo âm lịch hay dương lịch?",
    answer:
      "Can Chi năm sinh tính theo năm âm lịch, đổi vào mùng 1 Tết. Người sinh vào tháng 1 hoặc đầu tháng 2 dương lịch, trước Tết, vẫn thuộc Can Chi của năm âm trước đó.",
  },
  {
    question: "Ngũ hành nạp âm dùng để làm gì?",
    answer:
      "Nạp âm gán cho mỗi cặp Can Chi một hành trong ngũ hành, thường được tham khảo khi xem tuổi, chọn màu sắc hoặc hướng. Đây là quan niệm văn hóa truyền thống, không phải cơ sở khoa học để quyết định việc quan trọng.",
  },
];

export const NGAY_LE_SEO: SeoBlock[] = [
  {
    heading: "Ngày lễ Việt Nam theo âm lịch và dương lịch",
    paragraphs: [
      "Ngày lễ Việt Nam chia làm hai nhóm: lễ cố định theo dương lịch như Tết Dương lịch (1/1), 30/4, 1/5 và Quốc khánh 2/9; và lễ cố định theo âm lịch như Tết Nguyên Đán (1/1 âm), Giỗ Tổ Hùng Vương (10/3 âm), Tết Đoan Ngọ (5/5 âm), Vu Lan (15/7 âm) và Trung Thu (15/8 âm). Nhóm âm lịch mỗi năm rơi vào một ngày dương khác nhau nên cần quy đổi bằng thuật toán lịch âm.",
      "Trang này quy đổi mọi ngày lễ âm sang ngày dương của năm bạn chọn bằng thuật toán lịch Việt Nam (Asia/Ho_Chi_Minh, UTC+7), đồng thời đếm ngược tới ngày lễ sắp tới gần nhất.",
    ],
  },
  {
    heading: "Cách sử dụng lịch ngày lễ",
    paragraphs: [
      "Chọn năm để xem toàn bộ ngày lễ trong năm, lọc theo loại (quốc gia, truyền thống, quốc tế) hoặc theo âm/dương lịch, và tìm theo tên như “Trung Thu” hay “Quốc khánh”. Mỗi thẻ hiển thị thứ, ngày dương, ngày âm tương ứng và số ngày còn lại.",
      "Lưu ý: danh sách là các ngày lễ cố định theo lịch. Lịch nghỉ lễ chính thức và ngày nghỉ bù do Chính phủ công bố hằng năm, trang này không tự suy ra lịch nghỉ bù.",
    ],
  },
];

export const NGAY_LE_FAQ: FaqItem[] = [
  {
    question: "Ngày lễ sắp tới gần nhất là ngày nào?",
    answer:
      "Thẻ đầu trang hiển thị ngày lễ sắp tới gần nhất tính từ hôm nay theo múi giờ Việt Nam, kèm số ngày đếm ngược và ngày âm tương ứng.",
  },
  {
    question: "Giỗ Tổ Hùng Vương năm nay là ngày dương nào?",
    answer:
      "Giỗ Tổ Hùng Vương cố định vào 10/3 âm lịch. Chọn năm hiện tại trong công cụ và tìm “Giỗ Tổ” để xem ngày dương tương ứng của năm đó.",
  },
  {
    question: "Trang này có lịch nghỉ bù không?",
    answer:
      "Không. Trang chỉ liệt kê ngày lễ cố định theo âm và dương lịch. Lịch nghỉ lễ, nghỉ bù chính thức được Chính phủ công bố từng năm và có thể thay đổi.",
  },
];

export const TINH_TUOI_SEO: SeoBlock[] = [
  {
    heading: "Tuổi dương, tuổi mụ và tuổi âm khác nhau thế nào?",
    paragraphs: [
      "Tuổi dương là số năm trọn vẹn kể từ ngày sinh dương lịch — cách tính dùng trong giấy tờ. Tuổi mụ là cách tính truyền thống theo năm âm lịch: sinh ra đã tính 1 tuổi và mỗi Tết Nguyên Đán tăng thêm 1 tuổi, vì vậy tuổi mụ thường lớn hơn tuổi dương 1 đến 2 tuổi.",
      "Can Chi và mệnh nạp âm của một người được xác định theo năm âm lịch của ngày sinh. Người sinh vào tháng 1 hoặc đầu tháng 2 dương lịch, trước Tết, thuộc năm âm lịch trước đó — công cụ tự xử lý trường hợp này bằng thuật toán lịch âm thật.",
    ],
  },
  {
    heading: "Cách tính tuổi trên trang này",
    paragraphs: [
      "Nhập ngày sinh dương lịch, công cụ trả về tuổi dương chính xác đến năm, tháng, ngày; tuổi mụ; Can Chi và mệnh nạp âm năm sinh; ngày sinh âm lịch; cùng sinh nhật dương và sinh nhật âm sắp tới. Mọi tính toán diễn ra ngay trên trình duyệt, ngày sinh không được gửi đi hay lưu lại.",
    ],
  },
];

export const TINH_TUOI_FAQ: FaqItem[] = [
  {
    question: "Sinh trước Tết thì tính Can Chi năm nào?",
    answer:
      "Tính theo năm âm lịch của ngày sinh. Ví dụ sinh ngày 01/01/1990 dương lịch vẫn thuộc năm Kỷ Tỵ vì Tết Canh Ngọ rơi vào 27/01/1990.",
  },
  {
    question: "Tuổi mụ tính như thế nào?",
    answer:
      "Tuổi mụ bằng năm âm lịch hiện tại trừ năm âm lịch sinh cộng 1. Sinh ra đã tính 1 tuổi mụ và tăng thêm 1 mỗi khi qua Tết Nguyên Đán.",
  },
  {
    question: "Mệnh nạp âm có chính xác tuyệt đối không?",
    answer:
      "Mệnh nạp âm được tra theo bảng 60 hoa giáp của lịch vạn niên và mang tính tham khảo văn hóa, không phải kết luận khoa học.",
  },
];

export const KY_NIEM_SEO: SeoBlock[] = [
  {
    heading: "Đếm ngày kỷ niệm và các mốc 100, 365, 1000 ngày",
    paragraphs: [
      "Nhiều cặp đôi và gia đình kỷ niệm các mốc tròn ngày như 100 ngày, 365 ngày, 1000 ngày bên nhau bên cạnh kỷ niệm hằng năm. Công cụ đếm số ngày đã qua từ ngày bắt đầu, liệt kê ngày dương và ngày âm của từng mốc, và cho biết mốc tiếp theo còn bao nhiêu ngày nữa.",
      "Có hai cách đếm phổ biến: số ngày đã qua (ngày bắt đầu là ngày 0) và tính cả ngày đầu (ngày bắt đầu là ngày 1). Trang hiển thị cả hai để bạn chọn cách quen thuộc.",
    ],
  },
  {
    heading: "Kỷ niệm năm và ngày 29/02",
    paragraphs: [
      "Kỷ niệm hằng năm rơi vào cùng ngày, tháng dương lịch. Nếu ngày bắt đầu là 29/02, những năm không nhuận kỷ niệm được tính vào 28/02. Trang cũng hiển thị ngày âm lịch của ngày bắt đầu để tiện đối chiếu với ngày giỗ, ngày cưới âm lịch.",
    ],
  },
];

export const KY_NIEM_FAQ: FaqItem[] = [
  {
    question: "100 ngày kỷ niệm tính từ ngày nào?",
    answer:
      "Mốc 100 ngày là ngày bắt đầu cộng thêm 100 ngày. Nếu bạn đếm ngày đầu tiên là ngày 1 thì mốc 100 ngày theo cách đếm đó đến sớm hơn một ngày — trang hiển thị cả hai cách đếm để bạn đối chiếu.",
  },
  {
    question: "Ngày kỷ niệm có được lưu lại không?",
    answer:
      "Không. Mọi tính toán diễn ra ngay trên trình duyệt của bạn, ngày kỷ niệm không gửi đi và không lưu vào bộ nhớ trình duyệt.",
  },
  {
    question: "Đếm ngược tới một ngày kỷ niệm trong tương lai được không?",
    answer:
      "Được. Nếu nhập ngày ở tương lai, công cụ hiển thị số ngày còn lại và các mốc tính từ ngày đó.",
  },
];

/** /lich-am — "lịch âm tháng này / lịch âm theo tháng". Distinct from
 * the home page (which covers "lịch âm hôm nay"). */
export const LICH_AM_THANG_SEO: SeoBlock[] = [
  {
    heading: "Cách đọc lịch âm theo tháng",
    paragraphs: [
      "Mỗi ô trong bảng là một ngày dương lịch: số lớn là ngày dương, số nhỏ là ngày âm tương ứng. Ở ngày mùng 1, số âm được ghi kèm tháng (ví dụ 1/11) để bạn biết tháng âm mới bắt đầu từ ô đó. Hàng đầu tiên bắt đầu từ thứ Hai, cột cuối là Chủ nhật.",
      "Bấm vào một ô để xem chi tiết ngày đó: Can Chi ngày, tháng, năm, trực, tiết khí, giờ hoàng đạo và các ngày lễ nếu có. Dùng nút chuyển tháng hoặc ô chọn tháng, năm để xem tháng trước, tháng sau hay bất kỳ tháng nào từ 1900 đến 2100.",
    ],
  },
  {
    heading: "Vì sao một tháng dương luôn chứa hai tháng âm?",
    paragraphs: [
      "Tháng âm lịch bắt đầu vào ngày trăng non (sóc) và dài 29 hoặc 30 ngày, còn tháng dương dài 28 đến 31 ngày với ngày đầu tháng cố định. Hai loại tháng không trùng nhau, nên trong mỗi tờ lịch dương thường có phần cuối của một tháng âm và phần đầu của tháng âm kế tiếp.",
      "Vì vậy ngày mùng 1 âm lịch mỗi tháng rơi vào một ngày dương khác nhau. Muốn biết ngày giỗ hay ngày lễ âm lịch nằm ở đâu trong tháng dương, hãy tìm ô có ngày âm tương ứng thay vì nhớ theo ngày dương năm trước.",
    ],
  },
  {
    heading: "Tháng đủ và tháng thiếu",
    paragraphs: [
      "Tháng âm có 30 ngày gọi là tháng đủ, có 29 ngày gọi là tháng thiếu. Độ dài phụ thuộc khoảng cách thực tế giữa hai lần trăng non, không theo quy luật xen kẽ cố định, nên có năm hai tháng đủ hoặc hai tháng thiếu đi liền nhau.",
      "Điều này quan trọng khi hẹn việc vào ngày 30 âm lịch: tháng thiếu không có ngày 30, ngày cuối tháng là 29. Bảng tóm tắt phía trên ghi rõ tháng âm hiện tại là tháng đủ hay thiếu.",
    ],
  },
  {
    heading: "Tháng nhuận trong lịch âm",
    paragraphs: [
      "Một năm âm lịch có 12 tháng khoảng 354 ngày, ngắn hơn năm dương khoảng 11 ngày. Để lịch âm không trôi lệch khỏi mùa, cứ khoảng 2–3 năm lịch lại chèn thêm một tháng nhuận, khiến năm đó có 13 tháng. Tháng nhuận mang cùng số với tháng ngay trước nó, ví dụ tháng 6 nhuận nằm sau tháng 6.",
      "Theo phép tính lịch Việt Nam, tháng nhuận là tháng đầu tiên trong năm không chứa trung khí (một trong 12 tiết khí chính). Trên lịch tháng, tháng nhuận được ghi rõ chữ \"nhuận\" ở ngày mùng 1 và trong thẻ chi tiết ngày.",
    ],
  },
  {
    heading: "Ngày Rằm và mùng 1 trong tháng",
    paragraphs: [
      "Mùng 1 là ngày đầu tháng âm, trùng với trăng non; Rằm là ngày 15 âm lịch, gần thời điểm trăng tròn. Hai ngày này được viền nổi bật trong lịch tháng để bạn tiện chuẩn bị cúng lễ, ăn chay. Trăng tròn thực tế có thể rơi vào ngày 14, 15 hoặc 16 âm lịch, nhưng theo phong tục, Rằm vẫn tính là ngày 15.",
    ],
  },
];

export const LICH_AM_THANG_FAQ: FaqItem[] = [
  {
    question: "Lịch âm tháng này bắt đầu và kết thúc vào ngày nào?",
    answer:
      "Bảng tóm tắt ở đầu trang ghi ngày mùng 1, ngày Rằm và ngày cuối của tháng âm đang diễn ra, quy đổi sang ngày dương theo múi giờ Việt Nam (UTC+7).",
  },
  {
    question: "Vì sao ngày mùng 1 âm lịch mỗi tháng rơi vào ngày dương khác nhau?",
    answer:
      "Vì tháng âm dài 29 hoặc 30 ngày theo chu kỳ Mặt Trăng, còn tháng dương dài 28–31 ngày. Hai lịch lệch nhau dần, nên mùng 1 âm mỗi tháng trôi sang một ngày dương khác.",
  },
  {
    question: "Tháng nhuận âm lịch là gì và có thường xuyên không?",
    answer:
      "Tháng nhuận là tháng được chèn thêm để năm âm lịch không lệch khỏi mùa, khoảng 7 lần trong 19 năm. Tháng nhuận mang cùng số với tháng trước nó; năm có tháng nhuận có 13 tháng âm.",
  },
  {
    question: "Ngày giỗ rơi vào tháng nhuận thì tính thế nào?",
    answer:
      "Theo phong tục phổ biến, người mất vào tháng thường thì những năm có tháng nhuận trùng số vẫn làm giỗ ở tháng chính, không làm ở tháng nhuận. Người mất trong tháng nhuận thường được làm giỗ vào tháng chính cùng số ở các năm sau. Đây là tập quán tham khảo, mỗi gia đình có thể khác.",
  },
  {
    question: "Tháng thiếu có ngày 30 âm lịch không?",
    answer:
      "Không. Tháng thiếu chỉ có 29 ngày, nên nếu một việc hẹn vào ngày 30 mà tháng đó thiếu thì thường lùi về ngày 29 (ví dụ cúng tất niên vào 29 Tết khi tháng Chạp thiếu).",
  },
];
