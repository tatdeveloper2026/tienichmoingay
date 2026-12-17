# PLAN — tienichhangngay.com

> Tạo 06/12/2026. Chiến lược: **làm trước, mua domain sau** (dev + test trên `*.workers.dev`).
> Thứ tự: PLAN tổng (file này) → **theme** (duyệt) → plan triển khai chi tiết → code.

## 1. Mục tiêu

- Site tiện ích miễn phí cho người Việt, kiếm tiền bằng **AdSense** (SnapVido là downloader → chỉ Adsterra, CPM thấp).
- Chỉ tiếng Việt. Hub nhiều công cụ nhưng **đi theo cụm**: 2–3 tháng đầu chỉ cụm 1 (kí tự đặc biệt / tên game) cho sâu, có traffic mới mở cụm 2.
- Chi phí: domain ~$11.17/năm (~300k đ) + Workers free.

## 2. Đối thủ (SERP VN, 06/12)

| Cụm | Đang top | Cơ hội |
|---|---|---|
| Kí tự đặc biệt / tên FF | Blog bán lẻ: GearVN, FPT Shop, CellphoneS, Hoàng Hà, Quantrimang. Tool: kitudep, kituhay (backlink spam) | Blog chỉ là list tĩnh, không có tool → tool tốt + list riêng + "đã test trong game" chen được, nhất là long-tail |

## 3. Cấu trúc URL

```
/                                   Hub (ban đầu chủ yếu cụm 1)
/ki-tu-dac-biet                     Trang trụ (pillar): tool đầy đủ + kho ký hiệu
/ki-tu-dac-biet/<slug>              Trang con (spoke)
/gioi-thieu /bao-mat /dieu-khoan /lien-he
```

## 4. Trang

**MVP (10):** `/ki-tu-dac-biet`, `free-fire`, `khoang-trang`, `quan-doan`, `lien-quan`, `ten-nu`,
`chu-in-dam-facebook`, `bio-tiktok`, `trai-tim`, `chu-nho`.

**Mở rộng (40–60, tuần 3–4):** pubg, play-together, roblox, ten-doi, ten-ngan, chu-nguoc,
chu-gach-ngang, chu-viet-tay, ngoi-sao, vuong-mien, zalo… Chỉ thêm khi có list riêng ≥ ~50 mẫu.

## 5. Kỹ thuật

- Copy khung SnapVido (`D:/project/app-starter-kit`): TanStack Start + Cloudflare Workers, Tailwind v4 + shadcn,
  `seo.ts`, sitemap/robots, trang pháp lý, error page, font tự host. **bun, không npm.**
- Bỏ: extractors, `/api/*`, Turnstile/bot-guard, popunder/Social Bar, VPS, FB.
- Lõi thuần + `bun test`:
  ```
  src/lib/fancy/transforms.ts   biến đổi Unicode (đậm, nghiêng, viết tay, khoanh tròn, chữ nhỏ, ngược, gạch…)
  src/lib/fancy/vietnamese.ts   giữ chữ có dấu nguyên bản / bỏ dấu
  src/data/symbols/*.ts         kho ký hiệu theo chủ đề
  src/data/names/*.ts           mẫu tên theo trang
  src/data/pages.ts             config trang: slug, title, desc, kiểu mặc định, list, FAQ
  ```
- Tính năng: gõ → 30+ kiểu tức thì, **Copy 1 chạm**, đếm ký tự theo game, copy khoảng trắng tàng hình,
  ⭐ yêu thích (localStorage), 🎲 ngẫu nhiên.
- **List mẫu SSR trong HTML** (Google đọc được), tool là lớp thêm. Không backend → cache edge. Lighthouse ≥ 90.
- Bẫy: chữ Unicode toán học không có dấu TV; ký hiệu game không nhận → user test 20–30 ký hiệu trên FF/Liên Quân, gắn nhãn "đã test".

## 6. SEO on-page

- Title ≤ 60, description ≤ ~135 ký tự, H1 khớp từ khoá.
- Schema: WebApplication, FAQPage, BreadcrumbList.
- Internal link: pillar ↔ spokes, mỗi spoke "Xem thêm" 4–6 trang cùng cụm.
- `lastmod` thật, canonical, `lang="vi"`. GSC + Bing, Crawler Hints/IndexNow.
- Không: trang chỉ khác title (doorway), dịch máy, mua link, PBN, spam profile.

## 7. Traffic ban đầu

- SnapVido: link footer + `/tiktok` ("Tạo chữ đẹp cho bio TikTok").
- User: TikTok/Reels ngắn + nhóm FB game (vừa phải).

## 8. Kiếm tiền

| Giai đoạn | Ads |
|---|---|
| Tháng 1–2 | Không ads |
| ≥ 30 trang index + traffic đều (~tháng 2–3) | Xin AdSense (`ads.txt`, privacy nêu cookie quảng cáo) |
| AdSense chưa duyệt | Chỉ banner Adsterra, **không** popunder/Social Bar |

## 9. Đo lường

- CF Web Analytics + GSC. KPI: trang index, impressions/click thư mục `/ki-tu-dac-biet/`, event copy.
- Mốc: ~20/12 index · ~06/01 impressions · ~06/02 quyết cụm 2 / AdSense.

## 10. Lịch

| Bước | Việc | Trạng thái |
|---|---|---|
| 0 | PLAN tổng (file này) | ✅ |
| 1 | Theme: 3 mockup Claude (design/, design-impeccable/, design-taste/) → **user loại 08/12: xấu, không giữ chân người dùng**. Giao diện lấy từ **Lovable** (prompt `LOVABLE_PROMPT.md`, chỉ nêu mong muốn + chức năng) | ✅ chờ Lovable |
| 2 | Plan triển khai chi tiết (task-level) | sau khi duyệt theme |
| 3 | Dựng repo, lõi biến đổi + test, layout, trang pháp lý | |
| 4 | Data + nội dung 10 trang MVP, deploy workers.dev | |
| 5 | User mua domain + khai báo thongbaotenmien.vn → gắn domain, GSC | |
| 6 | Mở rộng 40–60 trang, link từ SnapVido | |
| 7 | Theo dõi GSC, xin AdSense, chọn cụm 2 (lịch âm / lương-thuế / ảnh) | |

## 11. Rủi ro

| Rủi ro | Giảm thiểu |
|---|---|
| Domain mới chậm lên top (2–6 tháng) | Long-tail trước, làm sâu 1 cụm |
| AdSense từ chối "low value content" | List riêng mỗi trang, trang pháp lý đủ, không ads xâm lấn |
| Ký hiệu không hiển thị trong game | Test thật, nhãn "đã test" |
| Hub loãng chủ đề | Không mở cụm 2 trước khi cụm 1 có traffic |
| Ai đó mua mất domain | Mua sớm khi dev xong MVP |

## 12. Phần server cơ bản (09/12) — `app/`

Stack giống hệt template Lovable/SnapVido (TanStack Start + CF Workers, `@lovable.dev/vite-tanstack-config`, bun).
Dev: https://tienichhangngay-dev.nguyenthanhtat147.workers.dev (noindex). `bun test` 28/28, build + tsc sạch.

| File | Vai trò | Khi ghép Lovable |
|---|---|---|
| `src/server.ts` | Header bảo mật, noindex ngoài host thật, cache HTML (5 phút trình duyệt / 1 giờ edge), www→apex 301, security.txt, IndexNow key, trang lỗi VN | Thay server.ts của Lovable (giữ `tanstackStart.server.entry: "server"` trong vite.config) |
| `src/lib/site-config.ts` | Brand, domain, prodHosts, trang tĩnh | Chép nguyên |
| `src/lib/seo.ts` | Meta, canonical, JSON-LD (WebSite, Organization, WebApplication, FAQPage, BreadcrumbList) | Chép nguyên, gọi trong `head()` mỗi route |
| `src/lib/fancy/*` (+ test) | 15 kiểu chữ, giữ/bỏ dấu, khung, đếm ký tự, khoảng trắng tàng hình | Thay logic Lovable tự viết |
| `src/lib/copy.ts` | Copy có dự phòng cho Zalo/FB/TikTok, `trackCopy` | Chép nguyên |
| `src/hooks/useFancyTool.ts` | Toàn bộ state trang công cụ (không UI) | UI Lovable gọi hook này |
| `src/data/*` (+ test) | Trang, game, ký hiệu, mẫu tên, FAQ, trang tĩnh. Test chặn title > 60, description > 135, mẫu trùng, tham chiếu sai | Chép nguyên, thêm nội dung ở đây |
| `src/routes/ki-tu-dac-biet/{index,$slug}.tsx`, `sitemap[.]xml.ts`, `robots[.]txt.ts`, trang tĩnh | Route + loader 404 thật cho slug chưa publish | Giữ loader/head, thay component |
| `src/components/{ToolView,Layout,StaticPage}.tsx` | **Giao diện tạm** | Bỏ, dùng giao diện Lovable |

Quy trình ghép: Lovable bật GitHub sync → clone → chép các file trên → nối UI Lovable vào `useFancyTool` + dữ liệu → `bun test` + build → deploy dev → kiểm tra HTML có mẫu tên/FAQ/JSON-LD.
Chưa làm: ảnh OG `/og-default.png`, analytics, script `indexnow`, custom domain (chờ mua domain).

## 13. Nội dung 10 trang MVP (12/12)

- Đủ 10/10 trang cụm kí tự đặc biệt: mỗi trang 40–44 mẫu riêng, 2 mục hướng dẫn, 2–3 FAQ. Nội dung ở `app/src/data/tool-pages/{game,social}.ts`, mẫu sinh bằng `mk()`.
- Test chặn: < 40 mẫu, trùng mẫu trang khác > 10%, mẫu dài quá giới hạn game.
- Giới hạn tên: Free Fire 12, Liên Quân 12 (nhiều blog ghi, chưa có nguồn Garena); PUBG 14 không có nguồn → chưa hiển thị ở trang nào. Bio TikTok 80 (nguồn thứ cấp).
- ⏳ User thử trong game: ký hiệu hiện đúng không + giới hạn 12 → xong mới đặt `testedInGame` / `verified: true`.
- Template Lovable phải hiển thị thêm: `page.guide`, và `SymbolItem.label` (ký tự vô hình cần nhãn).
