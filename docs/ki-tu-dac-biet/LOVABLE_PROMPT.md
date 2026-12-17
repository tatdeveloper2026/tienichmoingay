# Prompt Lovable: tienichhangngay.com

Chỉ nêu mong muốn và chức năng, giao diện để Lovable tự thiết kế.
Dán lần lượt 3 prompt, chờ prompt trước build xong mới dán prompt tiếp theo.

---

## PROMPT 1: Ý tưởng + trang chủ + trang công cụ mẫu

```
Tạo website "Tiện Ích Hằng Ngày" (tienichhangngay.com): bộ công cụ nhỏ, miễn phí cho người Việt,
không cần đăng nhập. Toàn bộ nội dung bằng tiếng Việt.

MONG MUỐN
- Người dùng chính: bạn trẻ chơi game (Free Fire, Liên Quân), dùng TikTok/Facebook, chủ yếu trên
  điện thoại, đến từ Google. Họ muốn có tên/chữ đẹp thật nhanh: gõ → chọn → copy → dán vào game.
- Cảm giác: thân thiện, đáng tin, có cá tính riêng, không giống các site kí tự đặc biệt cũ kỹ,
  đầy quảng cáo. Tên "Hằng Ngày" gợi ý ý tưởng thương hiệu, bạn tự do sáng tạo.
- Ưu tiên điện thoại: mở trang là thấy ngay ô nhập và kết quả, không phải cuộn.
- Nhanh, nhẹ, dễ dùng cho mọi người (dễ đọc, nút đủ lớn để bấm bằng ngón tay).
- Sau này site sẽ có thêm nhiều nhóm tiện ích khác (lịch âm, tính lương...), nên trang chủ
  là nơi tập hợp các tiện ích, hiện tại tập trung nhóm "Kí tự đặc biệt".
- Sẽ gắn Google AdSense sau: chừa sẵn vài vị trí quảng cáo hợp lý, chưa gắn code quảng cáo.

GIỚI HẠN KỸ THUẬT
- Chỉ frontend: không backend, không Supabase, không đăng nhập, không database.
- Logic tạo chữ đẹp viết thuần TypeScript, chạy trong trình duyệt, không gọi API ngoài.
- Nội dung (danh sách ký hiệu, mẫu tên, FAQ, thông tin từng trang) để trong các file dữ liệu
  riêng, để sau này dễ chuyển sang framework khác.

TRANG CHỦ "/"
- Giới thiệu ngắn site là gì.
- Ô tạo tên nhanh: gõ tên → xem ngay vài kiểu đẹp → copy, hoặc chuyển sang trang công cụ đầy đủ
  (mang theo tên đã gõ).
- Danh sách tiện ích: Kí tự đặc biệt, Tên Free Fire đẹp, Khoảng trắng tàng hình, Chữ in đậm
  Facebook (đang có); Lịch âm hôm nay, Lương Gross ↔ Net (sắp ra mắt).
- Các ký hiệu hay dùng, bấm là copy.

TRANG CÔNG CỤ "/ki-tu-dac-biet/free-fire" (dùng chung 1 khuôn cho mọi trang kí tự sau này)
Chức năng:
1. Gõ tên → hiện ngay khoảng 15 kiểu chữ: In đậm, In nghiêng, Đậm nghiêng, Viết tay, Cổ điển,
   Đậm hiện đại, Nghiêng hiện đại, Máy đánh chữ, Chữ nhỏ in hoa, Chữ nhỏ trên cao, Khoanh tròn,
   Chữ rộng, Lộn ngược, Gạch ngang, Gạch chân (dùng ký tự Unicode, copy dán được ở mọi nơi).
2. Tiếng Việt có dấu: các kiểu chữ Unicode không có bản có dấu → cho người dùng chọn
   "Giữ dấu" (giữ nguyên chữ có dấu) hoặc "Bỏ dấu" (chữ đồng đều). Trang tên game mặc định Bỏ dấu.
3. Chọn khung trang trí bao quanh tên: 亗…亗, ꧁…꧂, ★彡…彡★, ♛…♛, メ…メ, ☠…☠, 『…』, ঔৣ…ঔৣ, ✿…✿, ⚡…⚡...
4. Copy 1 chạm cho mọi kết quả, có phản hồi rõ ràng khi đã copy. Phải copy được cả khi mở
   trong trình duyệt của Zalo/Facebook/TikTok; nếu không copy được thì báo người dùng tự
   giữ để copy, không được báo "đã copy" sai.
5. Đếm số ký tự và cảnh báo khi vượt giới hạn tên của từng game (Free Fire, Liên Quân, PUBG).
   Giới hạn để trong file dữ liệu, đánh dấu "chưa kiểm chứng".
6. Nút copy "khoảng trắng tàng hình" (ký tự U+3164) để đặt tên game có dấu cách.
7. Lưu tên yêu thích (trên máy người dùng, localStorage) và xem lại.
8. Tạo tên ngẫu nhiên (kiểu chữ + khung ngẫu nhiên), bấm để tạo lại.
9. Kho ký hiệu chia theo nhóm (phổ biến, trái tim, ngôi sao, vũ khí...), bấm là copy;
   ký hiệu đã thử trong game có dấu "đã test".
10. Danh sách mẫu tên đẹp có sẵn (hiển thị ngay, không cần gõ), mỗi mẫu copy được.
11. Câu hỏi thường gặp và các trang liên quan cùng chủ đề.

Nội dung viết thật bằng tiếng Việt tự nhiên, không dùng lorem ipsum.
Trước mắt chỉ làm trang chủ và trang Free Fire để tôi duyệt giao diện.
```

---

## PROMPT 2: Đủ các trang

```
Thêm các trang dưới đây, dùng chung khuôn trang công cụ. Mỗi trang phải có nội dung RIÊNG:
tiêu đề, giới thiệu, kiểu chữ/khung mặc định phù hợp, ít nhất 40 mẫu tên hoặc ký hiệu
đúng chủ đề, 3–5 câu hỏi thường gặp, các trang liên quan. Không làm các trang chỉ khác tiêu đề.

- /ki-tu-dac-biet: trang tổng, đầy đủ công cụ + toàn bộ kho ký hiệu, dẫn tới mọi trang con
- /ki-tu-dac-biet/free-fire: tên Free Fire đẹp (bổ sung thêm nội dung)
- /ki-tu-dac-biet/khoang-trang: kí tự khoảng trắng, tàng hình
- /ki-tu-dac-biet/quan-doan: kí tự quân đoàn
- /ki-tu-dac-biet/lien-quan: tên Liên Quân đẹp
- /ki-tu-dac-biet/ten-nu: tên game nữ đẹp
- /ki-tu-dac-biet/chu-in-dam-facebook: chữ in đậm Facebook (mặc định giữ dấu)
- /ki-tu-dac-biet/bio-tiktok: chữ đẹp cho bio TikTok
- /ki-tu-dac-biet/trai-tim: kí tự trái tim
- /ki-tu-dac-biet/chu-nho: chữ nhỏ

Thêm trang: Giới thiệu, Chính sách bảo mật (không có tài khoản; tên yêu thích chỉ lưu trên máy;
sau này có thể dùng Google AdSense và cookie quảng cáo), Điều khoản, Liên hệ
(email lienhe@tienichhangngay.com, không cần form), và trang 404 thân thiện.
Menu và chân trang dẫn tới các trang này.
```

---

## PROMPT 3: SEO + hoàn thiện

```
Tối ưu SEO và hoàn thiện:
- Mỗi trang có title (≤ 60 ký tự), meta description (≤ 135 ký tự), canonical
  https://tienichhangngay.com/<đường-dẫn>, thẻ chia sẻ mạng xã hội, ngôn ngữ vi.
- Dữ liệu cấu trúc (JSON-LD): trang công cụ có WebApplication + FAQPage + BreadcrumbList;
  trang chủ có Organization + WebSite.
- Tạo sitemap.xml (ngày cập nhật thật từng trang) và robots.txt.
- Danh sách ký hiệu, mẫu tên và FAQ phải có sẵn trong HTML khi tải trang (prerender/SSG nếu được),
  để Google đọc được, không chỉ hiện sau khi chạy JavaScript.
- Tốc độ trên điện thoại tốt (mục tiêu Lighthouse mobile ≥ 90), không bị nhảy bố cục,
  không tràn ngang ở màn 360px, tên rất dài vẫn hiển thị gọn.
- Thêm hàm trackCopy(kiểu chữ, trang) (tạm thời console.log) để sau này gắn analytics.
```
