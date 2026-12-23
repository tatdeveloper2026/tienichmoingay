# CLAUDE.md — tienichmoingay.com

Đọc đầu mỗi phiên. Chi tiết lịch sử: `docs/HANDOFF.md`.

## Mục tiêu
Site tiện ích tiếng Việt: lịch âm hôm nay / tháng / năm, đổi ngày âm dương, ngày tốt, đếm ngược Tết, tính tuổi, can chi, kí tự đặc biệt + tên game.
**Ưu tiên hiện tại (user 21/12): KÉO TRAFFIC SEO trước, quảng cáo (AdSense, đang TẮT) tính sau.**

## Luôn hỏi: người dùng vào để làm gì?
| Cụm | Họ gõ | Cần gì (trong mấy giây) |
|---|---|---|
| Hôm nay âm mấy (lớn nhất) | "lich am hnay", "âm lịch hôm nay mùng mấy", "nay bao nhiêu âm lịch" | Ngày âm hôm nay + Rằm/mùng 1, ngày tốt/xấu, giờ tốt — 1–3 giây, điện thoại |
| Đổi ngày | "đổi ngày dương sang âm" | Nhập 1 ngày → ngày âm (giỗ, sinh nhật) |
| Ngày tốt | "xem ngày tốt … theo tuổi", "cưới tháng 1 2027" | Ngày tốt cho 1 việc, theo tuổi mình |
| Tết | "tết 2027 ngày nào", "29 tết", "mấy chủ nhật nữa tết" | Trả lời thẳng |
| Kí tự / tên game | "tên free fire ngầu/cute", "kí tự đặc biệt" | Copy ngay tên có sẵn |
Câu trả lời chính phải nằm ở **màn hình đầu iPhone (390×664)**.

## Luật
- **bun**, không npm. Test: `bun run test` (vitest, KHÔNG `bun test`), `bun run typecheck`, `bun run lint`.
- e2e: `bunx playwright test` (mặc định dev). Prod: `BASE_URL=https://tienichmoingay.com`. Dev Worker free dễ quá tải → `--workers=2`, không chạy lặp.
- Deploy: `bun run deploy:dev` (dev, noindex) → kiểm → `bun run deploy` (prod). Chờ ~10 s sau deploy. Sau khi thêm/đổi trang: `bun run indexnow`.
- Git: branch `cloudflare`; GitHub `main` phải = `cloudflare` (`git push origin cloudflare && git push origin cloudflare:main`).
- Mobile + iPhone trước. Báo cáo luôn ghi "chưa thử iPhone thật" nếu chưa.
- Giữ template MuseAI (user ghét theme Claude tự chế) — chỉ đổi thứ tự/cỡ khối có sẵn, dùng class/primitives sẵn có.
- KHÔNG xoá `public/googleabc78b8eaa46e3af.html` (xác minh GSC).
- Không in token/secret. Email đích Email Routing là riêng tư, không ghi vào code.
- Trả lời user: tiếng Việt, ngắn, bảng/bullet; nhiều phương án thì xếp hạng + chọn 1.
- Không đưa báo cáo/ghi chú lên claude.ai artifact / Claude Docs — chỉ để trong repo (`docs/`).

## Cấu trúc
- `app/` route mỏng · `features/<tiện ích>/` UI (client khi cần) · `lib/calendar/` tính lịch thuần, có test · `lib/seo/` metadata, nội dung SEO, JSON-LD · `lib/ki-tu/` dữ liệu kí tự · `tests/` vitest · `e2e/` Playwright.
- Cụm trang: `/lich-am/<năm>`, `/lich-am/<năm>/thang-<n>` (chỉ index cửa sổ năm), `/ngay-tot/<slug>` (tĩnh), `/ki-tu-dac-biet/<slug>` (tĩnh).

## Số liệu
- Cloudflare GraphQL bằng OAuth wrangler (`bunx wrangler whoami` để làm mới; token trong `%APPDATA%/xdg.config/.wrangler/config/default.toml`, không in). Account `c4a6976f9a832f98f82d3c59c31e5b45`, zone `8f8d145b4795cf2140fec0f394555ae2`.
  - Khách: `rumPageloadEventsAdaptiveGroups` (requestPath, refererHost, deviceType…). Lượt test e2e của Claude lẫn vào (MobileSafari iOS + Chrome Windows VN) → chỉ tin refererHost google/facebook.
  - Googlebot: zone `httpRequestsAdaptiveGroups` lọc `userAgent_like: "%Googlebot%"`.
- GSC: Claude không truy cập được → user gửi ảnh. Mốc: HANDOFF §3g.

## Agent (`.claude/agents/`)
`pm` (đánh giá/ưu tiên việc) · `seo` (số liệu + từ khoá) · `content` (tìm & viết nội dung) · `dev` (code) · `tester` (test trang) · `product` (đánh giá web, ý tưởng). Quy trình gợi ý: product/seo → pm chốt → content + dev → tester → pm nghiệm thu.
