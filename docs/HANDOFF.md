# Bàn giao tienichmoingay.com (cập nhật 21/12/2026)

Đọc file này trước khi làm tiếp trên máy khác. Code + plan + nội dung cụm kí tự đặc biệt đều nằm trong repo này.

## 1. Trạng thái

| Hạng mục | Trạng thái |
|---|---|
| Site | ✅ LIVE https://tienichmoingay.com — cụm **lịch âm** (layout MuseAI, Next.js 16) + cụm **kí tự đặc biệt** `/ki-tu-dac-biet` (10 trang, 18/12). Sitemap 32 URL |
| Hosting | Cloudflare Workers (gói free) qua OpenNext. Worker `tienichmoingay` (prod), `tienichmoingay-dev` (bản thử, noindex) |
| Domain | Mua ở **Spaceship** (16/12/2026), DNS đã chuyển về Cloudflare (nameserver `laylah` / `lou`). Custom domain apex + www gắn vào Worker |
| Google Search Console | File xác minh `public/googleabc78b8eaa46e3af.html` (URL-prefix). **KHÔNG xoá file này** |
| Branch chính | `cloudflare` (đã gộp `fix/review`, `fix/round2`). `main` = commit gốc của MuseAI |
| Kiểm tra 17/12 | 63 test đạt, typecheck + lint sạch. Lighthouse mobile prod: perf 82–85, a11y 100, best-practices 96, SEO 100. Playwright giả iPhone 13: 14 trang, 0 tràn, 0 lỗi. **Chưa thử iPhone thật** |

## 2. Chạy / deploy

```bash
bun install            # LUÔN dùng bun, không npm (README gốc của MuseAI ghi npm — bỏ qua)
bun run dev            # http://localhost:3000
bun run test && bun run typecheck && bun run lint
bun run deploy:dev     # build OpenNext + deploy bản thử → https://tienichmoingay-dev.<account>.workers.dev
bun run deploy         # build + deploy PROD (tienichmoingay.com)
```

- Cần `bunx wrangler login` (tài khoản Cloudflare chứa domain). Deploy là **tay từ máy**, chưa nối Cloudflare Builds với GitHub.
- OpenNext báo "not fully compatible with Windows" — vẫn chạy được; lỗi lạ thì build trong WSL.
- `bunfig.toml`: chặn package mới phát hành < 24h (chống supply-chain).

### File hạ tầng (do Claude thêm, không phải MuseAI)

| File | Vai trò |
|---|---|
| `wrangler.jsonc` | Worker + custom domain + KV cache. `html_handling: "none"` để file `.html` (xác minh Google) không bị redirect |
| `open-next.config.ts` | Cache ISR = KV (`NEXT_INC_CACHE_KV`), queue = memory |
| `cf-worker.ts` | Bọc worker OpenNext: www/http → https apex 301; `X-Robots-Tag: noindex` cho mọi host không phải domain thật |
| `public/_headers` | Cache `/_next/static/*` 1 năm, `/images/*` 30 ngày |
| KV namespace | prod `10de583d5f7649f19d207101ef524e6e`, dev `3b32d6b8e43349e183b630315be138bb` |

## 3. Việc đã làm 17/12

**Review toàn bộ code MuseAI (3 agent độc lập) + sửa 2 vòng:**
- Lịch âm khớp 100% từng ngày 1985–2035 với lịch thiên văn độc lập (astronomy-engine), đúng Tết + tháng nhuận. Đã sửa: ngày âm = 0 năm 2054/2062; Ông Táo = 23 tháng Chạp thật (trước lấy Tết − 7, sai 68/111 năm); trực theo tiết khí (trước theo tháng âm, lệch 90 ngày/năm); tính tuổi / kỷ niệm ngày 31, 29/2, sinh ngày 30 âm.
- "Hôm nay" tính ở trình duyệt theo giờ VN (`useVietnamToday`, `TodayText`, `lib/calendar/today-views.ts`) → không còn hiện ngày hôm qua khi cache cũ. ISR: trang chủ 3h, trang khác 6h, trang năm 1 ngày (giữ dưới 1.000 lần ghi KV/ngày).
- SEO: `/lich-am` thành "Lịch Âm Tháng Này" (trước trùng 80% trang chủ); trang năm chỉ index năm hiện tại −1…+3 (còn lại noindex,follow); title ≤ 60, description ≤ 135, không trùng; sitemap 22 URL, lastmod thật; bỏ BreadcrumbList 1 mục ở trang chủ.
- AdSense-ready một phần: ô quảng cáo ẩn khi chưa có `NEXT_PUBLIC_ADSENSE_CLIENT`; chính sách bảo mật viết lại (thì hiện tại, có mục cookie quảng cáo Google + 3 link bắt buộc, có Cloudflare Web Analytics).
- Tốc độ: ảnh 1200px (541 KB → ~150 KB), `images.unoptimized`, cache tĩnh. CSP cho phép Cloudflare Web Analytics.
- iPhone: ô nhập 16px (không tự zoom), nút chia sẻ có dự phòng clipboard → ô chọn chữ, form liên hệ không báo "thành công" giả, mailto ≤ 1800 ký tự (dài hơn thì tự copy nội dung).

## 3b. Việc đã làm 18/12 (prod `17973e4`)

- **Cụm `/ki-tu-dac-biet`** (hub + free-fire, khoang-trang, quan-doan, lien-quan, ten-nu, chu-in-dam-facebook, bio-tiktok, trai-tim, chu-nho): trang tĩnh (`force-static`, slug lạ → 404), mẫu nằm trong HTML, công cụ chạy trong trình duyệt. Code: `lib/fancy/`, `lib/ki-tu/`, `features/ki-tu-dac-biet/`, `app/ki-tu-dac-biet/`. Thêm vào header/footer, `/tien-ich`, trang chủ, sitemap. Chính sách bảo mật: có localStorage (danh sách tên đã lưu ⭐).
- **Ngày hoàng đạo theo 12 thần** (`lib/calendar/than.ts`): theo **tháng âm** (tháng 1 = Dần, tháng nhuận như tháng thường) — đối chiếu xemngay.com, xemlicham.com, lichvannien365.com 22 ngày × 3 trang khớp 66/66. `/ngay-tot`: ngày tốt = hoàng đạo **và** điểm trực ≥ 70 (ít ngày hơn trước, không còn mâu thuẫn với chấm trên lịch).
- Kiểm tra: 165 test; Playwright giả iPhone 13 13 trang 0 tràn/0 lỗi, nút copy chạy; Lighthouse prod `/ki-tu-dac-biet*` perf 90 / a11y 100 / BP 100 / SEO 100. Worker 1,18 MB gzip. **Chưa thử iPhone thật.**
- Còn mở: ký tự có thể không hiện trên iOS (𓆩 𓆪, ঔৣ, ᰔ, ᑫ, gạch ngang/gạch dưới) — FAQ đã nói; `/gioi-thieu` mới mô tả cụm lịch.

## 3c. Đợt 2 kí tự đặc biệt (20/12, branch `feat/ki-tu-batch2`, CHƯA deploy)

- +10 trang (tổng 20): pubg, roblox, play-together, ten-game-nam, ten-game-hai-huoc, ten-game-tieng-anh (`tool-pages/game-more.ts`), cute, vuong-mien, ngoi-sao, ten-tiktok (`tool-pages/social-more.ts`). Nhóm ký hiệu mới: cute, kaomoji, hoang-gia, sao-mau; khung mới `ʚ ɞ` (FRAMES[12]).
- Làm giàu thay vì tạo trang trùng: chữ nghiêng → `chu-in-dam-facebook` (mục + FAQ); tên FF ngầu → `ten-game-nam` + FAQ ở `free-fire`; tên LQ hài → FAQ `lien-quan`; tên game con gái → FAQ `ten-nu`.
- PUBG/Roblox/Play Together: KHÔNG ghi giới hạn độ dài (không có nguồn) → không có bộ đếm. `/gioi-thieu` mô tả cả 2 cụm.
- Ký tự rủi ro iOS (chưa thử máy thật): ꒰ ꒱ ꒳ (Yi), ໒ ა ୨ ୧ ପ ଓ ૮, ﻌ, ⸝; có FAQ cảnh báo ở `/cute`.

## 3c. 20/12 (prod `8a7e6fb`)

- **Kí tự đặc biệt đợt 2** (+10 trang, tổng 20; sitemap 42 URL): `pubg`, `roblox`, `play-together`, `ten-game-nam`, `ten-game-hai-huoc`, `ten-game-tieng-anh`, `cute`, `vuong-mien`, `ngoi-sao`, `ten-tiktok` — chọn theo Google Suggest VN 20/12. Dữ liệu: `lib/ki-tu/tool-pages/{game-more,social-more}.ts`. Ý định trùng trang cũ → làm giàu trang cũ (chữ nghiêng vào `chu-in-dam-facebook`, FAQ trỏ chéo). PUBG/Roblox/Play Together KHÔNG ghi giới hạn độ dài (không có nguồn). `/gioi-thieu` mô tả cả 2 cụm.
- Ký hiệu rủi ro iOS: ꒰ ꒱ ꒳, ໒ ა ୨ ୧ ପ ଓ ૮ ﻌ (FAQ `/cute` có cảnh báo).
- Sức khỏe 18–20/12: Worker 0 lỗi (3,4–4,9k req/ngày, CPU p50 5–10 ms, p99 ~260 ms), KV ghi ~100/ngày, Googlebot đã quét. 215 test.

## 3d. 20/12 tối: e2e + sửa lỗi 500 (prod `20de52f`)

- **Bộ e2e Playwright** (`e2e/`, `playwright.config.ts`): `iphone` = WebKit giả iPhone 13 (gần Safari), `desktop` = Chrome. Kiểm mọi URL sitemap (200, 1 h1, title/desc, canonical, JSON-LD, không tràn, không lỗi console), link nội bộ, 404, robots, file GSC, www/http redirect, X-Robots dev/prod, công cụ lịch với giá trị đã biết (Tết 2027 = 06/02, Bính Ngọ 2026, đồng hồ giả), 20 trang kí tự (gõ, giữ/bỏ dấu, copy, lưu ⭐ qua reload). Chạy: `bunx playwright install webkit chromium` (1 lần) → `bun run e2e` (dev) / `BASE_URL=https://tienichmoingay.com bun run e2e` (~3 phút). Prod 20/12: 90 đạt, 8 bỏ qua.
- 🔴→✅ **Prod trả 500 cho ~23% request khi nhiều request cùng lúc** (từ lúc launch). Log: "This promise was created by a request that has since ended…". Nguyên nhân: compatibility_date 2026-12 bật mặc định `handle_cross_request_promise_resolution`, OpenNext dùng chung promise giữa request. Sửa: thêm cờ `no_handle_cross_request_promise_resolution` (`wrangler.jsonc`). Sau sửa: 120/120 request song song trả 200 (dev + prod).
  - ⚠️ **Bài học giám sát:** GraphQL `workersInvocationsAdaptive.errors` báo **0** dù có 500 (OpenNext tự trả 500, Worker không ném lỗi) → theo dõi bằng **mã HTTP** (`httpRequestsAdaptiveGroups` theo `edgeResponseStatus`) hoặc chạy e2e, không tin cột errors.
  - Đổi `compatibility_date` / nâng OpenNext sau này → chạy lại phép thử tải song song + e2e.
- Sửa **đồng hồ đếm ngược Tết** (`features/dem-nguoc-tet/Countdown.tsx`): ngày/giờ/phút đứng ở giá trị lúc cache (tới 6h), chỉ giây chạy → giờ server truyền `serverNow`, client chạy theo giờ thật.

## 3e. 21/12: AdSense sẵn sàng (vẫn TẮT) + tốc độ `/lich-am` (prod `97ce77b`, deploy 21/12; prod e2e 91 đạt, 60/60 song song OK; Lighthouse prod `/lich-am` perf 84–89, LCP 3,5–4,4 s; `/` 89)

### Cách bật quảng cáo
Biến đọc lúc **build** (đặt trong `.env.local` / shell trước `bun run deploy`, KHÔNG phải biến runtime Worker):
```
NEXT_PUBLIC_ADSENSE_CLIENT=ca-pub-1234567890123456
NEXT_PUBLIC_ADSENSE_SLOTS={"home-after-calendar":"1234567890","ki-tu-after-tool":"2345678901"}
```
- Client sai định dạng (khác `ca-pub-<số>`) = coi như tắt. Key lạ / id không phải số bị bỏ qua. Key không có id → ô đó không hiện.
- Khi bật: `adsbygoogle.js` nạp trong layout; CSP (`lib/ads.ts` → `buildCsp`) mở `script-src` cho domain AdSense (pagead2/tpc/*.googlesyndication, *.doubleclick.net, *.google.com, adservice.google.com(.vn), *.gstatic.com, googletagservices, *.googleadservices, *.adtrafficquality.google, fundingchoicesmessages), `frame-src 'self' https:`, `img-src`/`connect-src` thêm `https:`. Google chỉ hướng dẫn CSP nonce + `strict-dynamic` (danh sách domain đổi theo thời gian); site dùng ISR nên dùng allowlist → **sau khi bật, mở Console trên vài trang xem có lỗi CSP không**, có thì thêm domain vào `AD_SCRIPT_HOSTS`.
- Tắt: CSP y như cũ (test `tests/ads.test.ts` khoá lại).
- `/ads.txt` = route `app/ads.txt/route.ts` (force-static, `text/plain`): có client → `google.com, pub-…, DIRECT, f08c47fec0942fa0`; không có → chỉ dòng comment. File `public/ads.txt` mẫu đã xoá.
- Ô ẩn bằng CSS (sidebar `/lich-am` dưới `lg`) không `push()`; hiện ra sau (xoay/kéo rộng) mới push (`components/layout/AdUnit.tsx`, ResizeObserver). Áp dụng mọi ô.

### Danh sách key (`AD_SLOT_KEYS` trong `lib/ads.ts` — test bắt buộc code và danh sách khớp nhau, cấm key động)
| Trang | Key |
|---|---|
| `/` | `home-after-calendar` |
| `/lich-am` | `lich-am-after-calendar`, `lich-am-sidebar` (chỉ desktop), `lich-am-in-seo`, `lich-am-bottom` |
| `/lich-am/[năm]` (mọi năm) | `lich-am-year-after-table` (trước là `lich-am-${year}-after-table`) |
| `/lich-van-nien` | `lich-van-nien-after-calendar` |
| `/doi-ngay-am-duong` | `doi-ngay-after-tool` |
| `/ngay-tot` | `ngay-tot-after-tool` |
| `/ngay-ram-mung-1` | `ngay-ram-after-list` |
| `/tra-cuu-can-chi` | `can-chi-after-tool` |
| `/tinh-so-ngay` | `tinh-so-ngay-after-tool` |
| `/tinh-tuoi` | `tinh-tuoi-in-content`, `tinh-tuoi-bottom` |
| `/dem-ngay-ky-niem` | `ky-niem-in-content`, `ky-niem-bottom` |
| `/dem-nguoc-tet` | `dem-nguoc-tet-after-countdown` |
| `/lich-ngay-le-viet-nam` | `ngay-le-in-content`, `ngay-le-bottom` |
| `/tien-ich` | `tien-ich-after-tools`, `tien-ich-bottom` |
| `/ki-tu-dac-biet` + 20 trang con | `ki-tu-after-tool` |

Không có ô: trang pháp lý, `/gioi-thieu`, `/lien-he`, 404. Có thể tạo ít ad unit hơn (vd 1 unit dùng cho nhiều key) — chỉ cần ghi cùng id cho nhiều key.

### AdSense — trước khi xin duyệt (checklist)
- [ ] **GSC → Thao tác thủ công + Vấn đề bảo mật** sạch (domain từng là blog spam 2015–16, redirect 2021–23). Có thao tác thủ công → xử lý trước, KHÔNG xin duyệt.
- [ ] GSC: ≥ 30 trang đã index, có traffic tự nhiên đều vài tuần.
- [x] `lienhe@tienichmoingay.com` nhận được thư — Email Routing bật 21/12 (MX route1–3.mx.cloudflare.net, SPF, DKIM cf2024-1; catch-all tắt; chỉ nhận, trả lời bằng Gmail riêng).
- [x] Có `/gioi-thieu`, `/lien-he`, `/chinh-sach-bao-mat`, `/dieu-khoan-su-dung`, link ở footer.
- [x] Chính sách bảo mật mục 4: Google + bên thứ ba dùng cookie quảng cáo, link `policies.google.com/technologies/partner-sites`, `adssettings.google.com`, `aboutads.info`. VN không bắt buộc CMP EEA → không làm banner cookie (traffic EEA đáng kể thì xem lại).
- [x] Không còn chữ mẫu: grep `TODO / lorem / placeholder / sắp ra mắt / coming soon` trong code trang = 0 (chỉ còn comment code). `lib/seo/site.ts` còn ghi "PLACEHOLDER" cho email → xoá dòng đó khi hộp thư chạy.
- [x] Không trang hỏng: e2e quét mọi URL sitemap (200, 1 h1, không lỗi console, không tràn ngang iPhone).
- [x] Điều hướng: header + footer + breadcrumb mọi trang; mobile-friendly (e2e WebKit iPhone 13). Chưa thử iPhone thật.
- [ ] ads.txt: sau khi bật, mở `https://tienichmoingay.com/ads.txt` thấy đúng pub-ID; AdSense báo "Đã cấp phép" sau vài ngày.
- ✅ **4 trang công cụ đã làm dày 21/12 (prod `bc0cf2a`)**, đếm chữ trong `<main>`: `/tinh-so-ngay` 452 → 1.202 (bảng số ngày từng tháng + năm nhuận `features/tinh-so-ngay/DaysReference.tsx`), `/dem-nguoc-tet` 510 → 1.221 (Tết sớm/muộn, mốc phong tục, 29/30 Tết, FAQ nghỉ Tết 5 ngày theo BLLĐ 2019), `/dem-ngay-ky-niem` 661 → 1.313 (bảng mốc 100…10.000 ngày + tên năm cưới `AnniversaryReference.tsx`), `/tinh-tuoi` 684 → 1.782 (bảng tuổi 1940→nay theo thập niên, client tự cập nhật theo hôm nay `AgeTableSection.tsx`). Số trong bài có test `tests/reference-tables.test.ts`.
- ⚠️ Còn lại: trang năm `/lich-am/2025…2029` ~580–720 từ, **cùng khuôn**, chỉ khác số (năm ngoài −1…+3 đã noindex) → thêm đoạn riêng theo năm (Can Chi năm, ngày lễ rơi vào thứ mấy, Tết sớm/muộn) hoặc chấp nhận vì có bảng dữ liệu riêng. `/lien-he` ~180 từ là bình thường.
- [ ] Nội dung kí tự đặc biệt: mỗi trang ≥ 40 mẫu riêng (test `ki-tu-pages`) — giữ khi thêm trang.

### Tốc độ `/lich-am` + `/` (Lighthouse mobile, build local `next start`, 2–3 lần/trang)
| Trang | Trước (perf / FCP / LCP) | Sau |
|---|---|---|
| `/lich-am` | 84–85 / 1,67 s / 4,30–4,33 s | 88–90 / 0,95 s / 3,71–3,84 s |
| `/` | 84 / 1,66 s / 4,38–4,39 s | 88–89 / 0,95 s / 3,77–3,92 s |
| `/ki-tu-dac-biet/free-fire` | 85 / 1,36 s / 4,38 s | 85–89 / 0,95–1,07 s / 3,55 s |

- Phần tử LCP: đoạn phụ đề `PageHero` (`<p class="mt-3 …">`, chữ "hôm nay" qua `TodayText`) — đã render sẵn trong HTML, không chờ JS.
- Vì sao LCP Lighthouse cao: Lighthouse mô phỏng (lantern) tính mọi file tải xong trước lần vẽ đầu; JS (async) luôn về trước lần vẽ đầu → toàn bộ JS + font bị tính vào LCP. Đo throttle thật (devtools) LCP chỉ ~2,2 s. Nên giảm JS/font = giảm LCP Lighthouse.
- Đã sửa: (1) `MonthCalendar` bỏ Zod (`lib/validation/month-year.ts`, test khớp `monthYearSchema`) → bớt ~31 KB gzip JS trên `/` + `/lich-am`; (2) font chỉ nạp weight dùng thật (Be Vietnam Pro 400/600/700/800, Playfair 700 — 500 và Playfair 600 không class nào dùng → không đổi giao diện); (3) preload thêm subset `latin-ext` (chữ ư/ơ/đ/ă rơi vào latin-ext vì Google đặt nó sau vietnamese → trước đây tải muộn sau layout) → FCP 1,66 → 0,95 s.
- Đã thử: bỏ hẳn lịch tháng chỉ giảm thêm ~0,15 s → phần còn lại là JS khung Next/React (~180 KB gzip), không đáng tách.

## 3f. 21/12 chiều: ưu tiên TRAFFIC (user: kéo traffic trước, ads tính sau)

- Mốc traffic 17–21/12 (Cloudflare RUM, bỏ lượt test): ~10 lượt người thật/ngày, Google giới thiệu 5 lượt cả tuần.
- **Trang lịch âm theo tháng** `/lich-am/<năm>/thang-<n>` (prod `f0b989b`): lịch tháng (MonthCalendar), mùng 1 + Rằm, ngày tốt tháng (hoàng đạo + trực ≥ 70, cùng luật /ngay-tot), ngày lễ, tiết khí, FAQ riêng từng tháng. Logic `lib/calendar/month-view.ts` (test `tests/month-view.test.ts`). Index 24 tháng (năm nay + năm sau, `isIndexableMonth`), tháng khác 1900–2100 dựng khi có người vào + noindex. Link nội bộ: lưới 12 tháng (`MonthLinks`) trên `/lich-am` (năm nay + năm sau) và trang năm. ~1.800 từ/trang. Sitemap 42 → 66 URL.
- **IndexNow** (Bing/Yandex…): key file `public/<key>.txt`, `bun run indexnow` gửi toàn bộ sitemap prod. 21/12 gửi 66 URL → 202. Chạy lại sau mỗi deploy có trang mới. Google KHÔNG dùng IndexNow → vẫn cần Search Console.
- Bài học: ngay sau `wrangler deploy` có vài giây trang mới trả 404 (bản cũ còn chạy) → chờ ~10 s rồi mới kiểm tra / gửi IndexNow.
- Token wrangler OAuth CÓ quyền `email_routing (write)` → việc Email Routing sau này Claude tự làm được.
- ✅ **Cụm ngày tốt theo dịp** `/ngay-tot/<slug>` (21/12 tối): `thang-chap-2026` (29 ngày, từng ngày tốt/xấu + việc hợp + giờ), `xuat-hanh-tet-2027` (mùng 1–10, hướng Hỷ Thần/Tài Thần theo can ngày), `cuoi-hoi-2027`, `khai-truong-2027`, `dong-tho-2027` (từng tháng, link sang trang tháng). Cấu hình + logic `lib/calendar/ngay-tot-pages.ts`, nội dung `lib/seo/ngay-tot-pages-content.ts`, test `tests/ngay-tot-pages.test.ts`. Luật: cùng /ngay-tot; Tam Nương (3,7,13,18,22,27 âm), Nguyệt Kỵ (5,14,23), tháng 7 âm (cưới) chỉ ĐÁNH DẤU, không ẩn. Trang tĩnh hoàn toàn (`revalidate = false`, `dynamicParams = false`). Link cụm (`NgayTotClusterLinks`) trên /ngay-tot, /dem-nguoc-tet. Thêm năm mới: thêm cấu hình vào `NGAY_TOT_PAGES` + nội dung (vd `thang-chap-2027`, `cuoi-hoi-2028` khoảng tháng 10–11/2027).
- ✅ **Kí tự đặc biệt 20 → 40 trang** (`lib/ki-tu/tool-pages/batch3.ts`, theo Google Suggest: zalo, ten-facebook, instagram, mui-ten, chu-gach-ngang, chu-nguoc, ten-doi, ten-buon, minecraft, ten-ff-lanh-lung, ten-ngau, not-nhac, canh, hoa, meo, dau-tick, ban-phim, lien-minh, ten-clan, ten-doc-la). Một số kí hiệu hiếm có thể hiện ô vuông trên máy cũ — chưa thử máy thật.
- Bài học CPU: e2e chạy nhiều lần trên dev (~13k request/ngày) → Worker free báo "exceeded resources" + treo; prod khách thật P50 ~1 ms CPU. Dev e2e chạy `--workers=2`, đừng chạy liên tục.
- Tiếp theo: chờ GSC có số (≥ 2 tuần) → chọn cụm đẩy tiếp theo số liệu; trang năm `/lich-am/<năm>` còn cùng khuôn.

## 3g. 23/12: mốc GSC đầu tiên + trả lời nhanh Đếm ngược Tết

- GSC (3 tháng, dữ liệu tới ~21/12, site mới từ 17/12): **8 click / 550 hiển thị, CTR 1,5%, vị trí TB 21,3**. Truy vấn có click: âm lịch hôm nay (1/11), am lich hom nay, nay bao nhiêu âm lịch, doi lich am duong, đổi ngày dương sang âm, "mấy cái chủ nhật nữa tết", "năm 2027 có 29 tết không". Nhiều hiển thị 0 click: lich am hnay (21), lịch âm (17), lịch âm hôm nay (14) → từ khóa đầu, cạnh tranh, vị trí còn thấp.
- `/dem-nguoc-tet` thêm ô trả lời nhanh (render server + tự cập nhật ở trình duyệt): còn mấy chủ nhật nữa là Tết, Tết năm X có 30 Tết không, ngày mùng 1. Hàm `sundaysBetween` + test `tests/tet-quick-facts.test.ts`.
- Đánh giá lại ~06/01/2027 (28 ngày): hiển thị/ngày, truy vấn mới từ cụm ngày tốt + kí tự.

## 3h. 23/12 chiều: đánh giá UX/SEO theo dữ liệu thật + sửa 6 mục (prod `72cadef7`)

Dữ liệu (23/12): khách thật ~vài lượt/ngày, Google đưa vào `/doi-ngay-am-duong`, `/tra-cuu-can-chi` (Android). Googlebot 20–23/12: 92 lượt, ~25 vào `/lich-am/2072…2100` (noindex), 0 vào trang mới. iPhone 13: ngày âm ở màn hình 3 trang chủ; tên mẫu FF ở màn hình 6; Zod 106 KB JS trên mọi trang tool.

| # | Sửa | Đo sau sửa (dev, iPhone 13) |
|---|---|---|
| 1 | Trang chủ + TodayHero: thẻ ÂM LỊCH lên trước trên mobile (`max-md:order-first`), số ngày âm to, dòng thứ/ngày dương + hoàng/hắc đạo; subtitle trang chủ = câu trả lời "Hôm nay … là Rằm (15) tháng 11 âm lịch" (`TODAY_TEXT.homeSubtitle`) | ngày âm y=180 (màn hình 1) |
| 2 | Trang năm/tháng ngoài cửa sổ index: `noindex,nofollow`; link năm/tháng kề ngoài cửa sổ `rel=nofollow` | Googlebot hết đi chuỗi 2072→2100 — **kiểm lại ~30/12** bằng GraphQL Googlebot |
| 3 | Đổi ngày: mặc định Dương→Âm, chọn ngày là đổi ngay, kết quả 1 dòng dưới ô nhập | kết quả y=583 (màn hình 1) |
| 4 | Kí tự: 12 mẫu đầu "Mẫu hay, bấm là copy" lên trên công cụ, phần còn lại sau | mẫu y=420 |
| 5 | Ngày tốt: ô năm sinh âm lịch → bỏ ngày xung tuổi (lục xung, `lib/calendar/tuoi-xung.ts`) | 1990 Canh Ngọ: bỏ 2 ngày Tý |
| 6 | Bỏ Zod khỏi client: `lib/validation/schemas.ts` tự viết, cùng API; `tests/schemas-parity.test.ts` so 1-1 với bản Zod cũ (`tests/zod-reference.ts`) | JS trang tool 678→577 KB, 658→557 KB |

Test: vitest 425/425, typecheck, lint; e2e dev 130 đạt. Chưa thử iPhone thật.
Agent mới: `.claude/agents/` (pm, seo, content, dev, tester, product) + `CLAUDE.md` riêng repo.

## 3i. 23/12 tối: trang lịch âm từng ngày + ngày mai

Vì sao: Google Suggest 23/12 có nhiều truy vấn theo ngày cụ thể ("ngày 25/12/2026 là ngày bao nhiêu âm lịch / có tốt không / là thứ mấy", "lịch âm ngày 23 12 2026", "ngày 1 tháng 1 năm 2027 âm lịch", "lịch âm ngày mai", "ngày mai là ngày bao nhiêu âm lịch"); site chưa có trang ngày.

- `/lich-am/<năm>/thang-<m>/ngay-<d>` (`app/lich-am/[year]/[month]/[day]/page.tsx`, logic `lib/calendar/day-page.ts`): câu trả lời ngay subtitle (thứ, ngày âm, Can Chi, tốt/bình thường/xấu), thẻ kết quả, hợp 5 việc (cùng luật `/ngay-tot`), nên làm/nên tránh theo 12 trực, tuổi xung (lục xung), chi tiết ngày, FAQ 4 câu theo Suggest, link ngày trước/sau.
  - Index **30 ngày trước → 180 ngày sau** hôm nay (`DAY_INDEX_WINDOW`, ~211 URL trong sitemap). Ngoài cửa sổ: `noindex,nofollow`, link kề `rel=nofollow`. `ngay-06` / ngày không tồn tại → 404. ISR **7 ngày** (KV free 1.000 ghi/ngày chung cả tài khoản), không dựng sẵn.
- `/lich-am/ngay-mai` (`TomorrowView`, client tự tính theo giờ VN như trang chủ).
- Link vào: trang tháng có lưới "Xem từng ngày", ô chi tiết của lịch tháng có link sang trang ngày, trang chủ có link "Lịch âm ngày mai".
- `dayQuality` chuyển từ `TodayHero.tsx` ("use client") sang `lib/calendar/day-quality.ts` — gọi hàm export từ file client trong server component làm trang 500.
- e2e: smoke/links chỉ lấy mẫu 1/30 trang ngày (`sampleDayPages`), thêm test trang ngày + ngày mai.
- Đo (dev, iPhone 13): câu trả lời y=286, ô tốt/xấu y=583 (màn hình 1), 0 tràn, 0 lỗi JS. 30 trang ngày mới mở song song: 30/30 200. Ngay sau deploy có vài lượt 500 lần đầu rồi hết.
- ⚠️ 23/12 tối: deploy prod bị chặn — tài khoản chạm trần **KV free 1.000 ghi/ngày** (mã 10048; dev deploy + e2e nhiều lần trong ngày). Reset 07:00 VN. Prod vẫn chạy bình thường (ghi KV lỗi chỉ làm trang dựng lại). Bài học: hạn chế deploy dev/e2e dev nhiều lần/ngày.
- **Đánh giá lại ~06/01**: GSC tab Trang lọc `/lich-am/20` — số trang ngày được index, truy vấn "ngày …/… âm lịch". Index ít/không có hiển thị sau 3 tuần → thu cửa sổ lại (vd 60 ngày) thay vì mở rộng.

## 3j. 24/12: lên prod trang ngày + chuyển cache KV → R2

- Deploy 0f2f5fbe (cache KV): `/ki-tu-dac-biet`, `/lich-van-nien` (2 entry lớn nhất ~780 KB) **treo** gần như mọi lượt trên prod (HTML trả 1 phần rồi đứng), dev không bị → rollback 2 lần về 72cadef7.
- Sửa: ISR cache **R2** (`tienichmoingay-cache`, dev `tienichmoingay-dev-cache`; `open-next.config.ts` r2IncrementalCache; deploy = `opennextjs-cloudflare build && opennextjs-cloudflare deploy` để nạp 97 trang dựng sẵn vào R2). R2 free 1 triệu ghi/tháng (KV chỉ 1.000/ngày chung tài khoản). Sau deploy prod 3c62f1a7: 35/35 lượt 200, hết treo. KV `10de583d…`/`3b32d6b8…` không còn dùng (để đó, xoá sau).
- Prod e2e: 129 đạt, 1 lỗi + 5 flaky — đều 503 mã 1102 (Worker free vượt CPU khi e2e dựng nhiều trang mới cùng lúc). Lỗi này có từ trước (vài lượt/giờ, vọt lên khi tải). Khách thật ít nên chưa đáng kể; traffic lên → Workers Paid $5.
- Links e2e chỉ kiểm 1/30 link trang ngày.
- WAF chặn bot dò file (1.731 lượt 404/ngày từ 1 bot ở Bỉ): chờ user tạo token `Zone WAF Edit` → `.dev.vars` `CF_WAF_TOKEN`.

## 3k. 24/12 chiều: nguyên nhân treo + cache biên + WAF

- **Nguyên nhân treo (log):** lượt dựng trang bị Worker free cắt CPU (503/1102) khi tải cao → Next gộp request cùng trang nên các lượt sau chờ promise của lượt đã chết (wall 55 s, CPU 4 ms, "waitUntil tasks cancelled"), kẹt tới khi isolate khởi động lại (deploy/rollback thì hết). R2/KV không phải gốc.
- **Tải thật 23–24/12:** ~22k lượt là e2e/curl của Claude (Chrome 161 Playwright, iPhone iOS 15, HeadlessChrome) → hạn chế chạy e2e toàn bộ trên prod; bot dò file Bỉ ~2,4k; SERanking 130; ElevenLabs 28.
- **Cache biên** (`cf-worker.ts`, Cache API, free): GET trang tĩnh/ISR (có `x-nextjs-cache`), 200, không cookie → giữ 10 phút ở colo; bỏ qua RSC/prefetch/`_rsc`/`/_next`/revalidate nội bộ. Header `x-edge-cache: HIT|MISS`. Không chạy trên workers.dev (dev luôn qua Next).
- **WAF** (token `CF_WAF_TOKEN` trong `.dev.vars`, chỉ Zone WAF): "Chặn dò file bí mật" (.env/.git/wp-/.php/.pem/.yml/.zip/.bak/.swp…) + "Chặn bot SEO/AI vô ích" (Ahrefs, Semrush, SERanking, MJ12, DotBot, PetalBot, Bytespider, ElevenLabs, DataForSeo, BLEX…). Không chặn Googlebot/Bing/Cốc Cốc/Facebook/GPTBot/ClaudeBot.
- Prod 842eeef6: e2e lunar + kitu 115/115 đạt. Nếu còn treo khi có traffic thật → Workers Paid $5.

## 3l. 25/12: dựng sẵn trang ngày

- **504 trong analytics KHÔNG phải lỗi:** `requestSource = edgeWorkerCacheAPI` (Cache API `match` trượt được ghi 504, `put` = 204). Lọc lỗi thật: `requestSource: "eyeball"`, status ≥ 500.
- Lỗi thật 24h tới 25/12: 60 × 503 (1102), toàn **GPTBot** quét trang ngày chưa dựng.
- Sửa: `generateStaticParams` trang ngày = cửa sổ index + 21 ngày (~232 trang) dựng lúc build → R2 (deploy nạp 329 mục). Trang ngoài cửa sổ vẫn dựng theo yêu cầu. **Nên deploy lại ~2 tuần/lần** để cửa sổ dựng sẵn trượt theo ngày.
- Prod bcd4690c: trang ngày chưa ai mở trả `x-nextjs-cache: HIT`, 30 song song 30/30 = 200.

## 3m. 25/12: 2 trang Tết 2027 theo Google Suggest

- `/lich-nghi-tet-2027`: công chức nghỉ 7 ngày 04/02 → 10/02/2027 (28 Chạp → mùng 5), đi làm lại 11/02. Nguồn: TB 11483/TB-BNV 09/10/2026 theo Tạp chí Công Thương, Lao Động, Dân trí (link cuối trang; CHƯA đọc văn bản gốc). Doanh nghiệp: Điều 112/98 BLLĐ 2019. Học sinh: theo từng tỉnh (không đưa số).
- `/nam-2027-la-nam-con-gi`: Đinh Mùi, Dê, Thiên Hà Thủy, 06/02/2027 → 25/01/2028; hợp/kỵ tuổi, màu, tam tai (dân gian), bảng tuổi Mùi 1943–2027.
- Dữ liệu tính bằng bộ lịch (`lib/calendar/tet-2027.ts`, test `tests/tet-2027.test.ts`). Link từ khối "Ngày tốt theo dịp". Tĩnh hoàn toàn. Sitemap 305, IndexNow 305 → 200.
- 26/12: `/cung-ong-cong-ong-tao-2027` (23 Chạp = T7 30/01/2027, ngày HẮC ĐẠO → trang nói rõ, chọn giờ hoàng đạo; bảng 20→23 Chạp, mâm cúng, thả cá). Test trong `tests/tet-2027.test.ts`.
- Suggest còn: "lịch nghỉ tết 2027 học sinh/tphcm/hà nội" (chờ Sở GD công bố), "ngày tốt tháng 1 2027", "giao thừa 2027 cúng màu gì".

## 3n. 26/12: crawler Meta làm sập Worker free

- 25/12 22h → 26/12 09h VN: **~3.100 lượt 503** (eyeball). Thủ phạm: IP Meta `2a03:2880::/32` (ASN 32934), UA giả Chrome Mac/Windows, hàng chục IP, quét cả trang ngày ngoài cửa sổ (2000, 2056…) → dựng theo yêu cầu → Worker free bị cắt CPU, kéo theo trang đã cache cũng 503.
- WAF luật 3 "Chặn crawler Meta giả trình duyệt": `ip.src.asnum eq 32934` trừ UA `facebookexternalhit` / `facebookcatalog` / `meta-externalfetcher` (xem trước link khi chia sẻ vẫn chạy, đã thử → 200). Sau khi bật (~09:55 VN): 503 → 0, Meta nhận 403.
- e2e giờ import `test` từ `e2e/test.ts` (chặn beacon Cloudflare Web Analytics) → RUM chỉ còn khách thật. Trước 26/12, các ngày 20–24/12 có 400–1.000 lượt là e2e; khách thật ~3–6 lượt/ngày, Google 9 lượt/7 ngày.
- Còn mở: trang ngày ngoài cửa sổ vẫn dựng theo yêu cầu (người dùng tra ngày sinh cần) → nếu bot khác lặp lại, cân nhắc rate limit rule (free 1 luật) cho `/lich-am/*/thang-*/ngay-*`.

## 3o. 28/12: bot nhiều IP ngày 27/12 + WAF luật 4 + e2e GitHub hỏng

- 27/12 ~05:40–08:15 VN: **6.206 lượt 503**, bot giả Chrome 152, ~220 IP nhiều nước (1 IP Mỹ chiếm 57%), ~96% vào trang ngày. Trang ngoài `/lich-am/…` không thấy 503.
- User 28/12: bot Google/Facebook/nền tảng thì cho, bot độc + bot lạ thì chặn.
- **WAF luật 4 "Xác minh bot lạ ở trang ngày/tháng xa"** (Managed Challenge): `/lich-am/<năm>/thang-…` ngoài 2026 và 2027, trừ bot Cloudflare đã xác minh (`cf.client.bot`) + UA facebookexternalhit, coccocbot, Zalo, TelegramBot, Twitterbot. Người thật có thể phải chờ xác minh vài giây. **Cuối 2027 phải thêm năm 2028 vào phần miễn.**
- **WAF luật 3 (Meta) thu hẹp**: chỉ còn chặn ở `/lich-am/…`; các trang khác crawler Meta vào được.
- Không dùng rate limit: ~220 IP quét chậm nên không bắt được. Còn hở: trang ngày 2026–2027 chưa dựng sẵn.
- `e2e-prod` trên GitHub hỏng ở bước cài package các lần 23–27/12 (e2e không chạy): `bun.lock` v2 cần bun 1.4, workflow ghim 1.3 → đổi 1.4.x.
- Test `links` + `lunar` chấp nhận 403 có header `cf-mitigated: challenge` ở các trang trên.
- User đã mở trang năm 1990 và qua được bước xác minh (28/12).

### Mốc GSC 7 ngày (20–26/12, user gửi ảnh 28/12)

- **9 click / 732 hiển thị, CTR 1,2%, vị trí TB 24,9.** Click theo ngày: 3, 0, 2, 3, 1, 0, 0. Hiển thị theo ngày (ước từ biểu đồ): 96, 163, 139, 137, 103, 45, 49.
- Hiển thị giảm từ 24/12, còn khoảng 1/3 vào 25–26/12. Chưa rõ nguyên nhân (nhu cầu sau Rằm 23/12, đợt treo/503 24–26/12, hoặc Google thử hạng site mới) → cần tab Cụm từ + Trang và số trang đã index.
- Cụm từ 7 ngày (nhấp/hiển thị): âm lịch hôm nay 1/10, am lich hom nay 1/6, lịch 1/5, hnay bao nhiêu âm 1/4, nay bao nhiêu âm lịch 1/3, âm lich hôm nay 1/3, lich tay 1/1, gio dep hom nay 1/1, **nay là ngày gì âm lịch 0/46**.
- Đã làm: trang chủ thêm 2 FAQ tính theo ngày hôm nay (`homeFaqWhatDay`, `homeFaqGoodHours` trong `lib/seo/today-text.ts`, test `tests/home-faq.test.ts`); giữ nguyên title + bố cục. Xem lại cụm "nay là ngày gì âm lịch" ~06/01.
- GSC báo `BreadcrumbList` thiếu `itemListElement` ở trang chủ: `webPageJsonLd` trỏ `@id` tới breadcrumb không tồn tại → chỉ khai báo khi có ≥ 2 mục (test `tests/jsonld.test.ts`). Chỉ ảnh hưởng kết quả nhiều định dạng, không phải lý do mất index.
- **Mốc lập chỉ mục (dữ liệu tới 25/12): 6 trang được index** (từ ~18, giảm từ ~22/12); 129 chưa: 86 noindex, 22 đã thu thập chưa index, 21 đã phát hiện. Kiểm 306 URL sitemap: 200 hết, 0 noindex nhầm, canonical đúng. Không có Thao tác thủ công (user kiểm 28/12).
- **Thu cửa sổ trang ngày (user duyệt 28/12):** sitemap + link follow 7 ngày trước → 60 ngày sau (68 trang, trước là 211); thẻ robots index rộng thêm 21 ngày để không dính noindex cũ; vẫn dựng sẵn 232 trang để tránh 503. **Phải deploy lại trong vòng 21 ngày.** Số "noindex" trong GSC sẽ tăng, là chủ ý. Tạm ngừng thêm trang mới tới khi index tăng; so lại với mốc 6 trang ~06/01.
- **Kiểm tra sau deploy:** cache biên (`cf-worker.ts`, chạy cả trên workers.dev — §3k ghi "không" là sai) giữ HTML theo URL 10 phút. Mở trang quá sớm sau deploy sẽ ghim bản cũ → chờ ~30 s, thêm tham số ngẫu nhiên `?x=<số mới>`; `bun run indexnow` nên chạy sau deploy > 10 phút (script đọc sitemap prod).

## 4. Việc còn dở

### User làm
- [x] **Cloudflare Email Routing** (21/12): `lienhe@tienichmoingay.com` → Gmail của chủ site. MX + SPF + DKIM đã kiểm từ ngoài; catch-all tắt.
- [ ] **Search Console**: Verify, gửi `sitemap.xml`, xem **Thao tác thủ công** + **Liên kết** (domain từng là blog spam 2015–16 và redirect 301 2021–23; disavow nếu nhiều link rác).
- [ ] Khai báo tên miền trên `thongbaotenmien.vn` (nhà đăng ký nước ngoài: **Spaceship, Inc.**).
- [ ] Thử iPhone thật (Safari + Google App).
- [ ] Cho tài khoản GitHub làm việc quyền ghi repo (17/12: `nguyenthanhtat` bị 403).

### Claude làm tiếp (theo plan)
1. ~~Cụm kí tự đặc biệt~~ ✅ 18/12. Mở rộng tiếp lên 40–60 trang (theo PLAN-goc) khi GSC có số liệu. Nguồn gốc vẫn giữ ở `docs/ki-tu-dac-biet/` để tham khảo. Nguồn sẵn ở `docs/ki-tu-dac-biet/src/` (viết cho TanStack, cần port sang Next App Router):
   - `fancy/` — 15 kiểu chữ Unicode, giữ/bỏ dấu, 12 khung, đếm ký tự, khoảng trắng tàng hình (+ test).
   - `data/tool-pages/{game,social}.ts` — **10 trang đã có nội dung** (40–44 mẫu riêng/trang, 2 mục hướng dẫn, FAQ): trang trụ, free-fire, khoang-trang, quan-doan, lien-quan, ten-nu, chu-in-dam-facebook, bio-tiktok, trai-tim, chu-nho. `pages.test.ts` chặn trang mỏng (< 40 mẫu, trùng > 10%, title/desc dài).
   - `hooks/useFancyTool.ts` — toàn bộ state công cụ (thêm `"use client"` khi port). `copy.ts` — copy có dự phòng cho Zalo/FB.
   - `seo.ts` — JSON-LD mẫu (đổi sang helper `lib/seo/jsonld.ts` của site).
   - Giao diện: theo phong cách MuseAI hiện có (`components/ui/primitives.tsx`, màu/font site), KHÔNG tự nghĩ theme mới (user chê theme Claude).
   - Giới hạn tên game: Free Fire 12, Liên Quân 12 theo blog VN, chưa có nguồn Garena (`verified:false`); PUBG không có nguồn → không hiển thị.
2. ~~AdSense — phần code~~ ✅ 21/12 (prod `97ce77b`). Còn lại: xem mục 3e.

### Theo dõi
- CPU Worker: render trang mới 100–550 ms (gói free ghi 10 ms). 17/12: 617 request, 0 lỗi. Thấy lỗi 1102 → cân nhắc Workers Paid $5 hoặc prerender trang năm.
- KV free 1.000 lần ghi/ngày — nếu bot quét nhiều trang năm thì xem lại.
- Trước 1968 VN dùng lịch UTC+8, code dùng UTC+7 cho mọi năm → ngày sinh âm người lớn tuổi có thể lệch.

## 5. Plan tổng (tóm tắt — bản đầy đủ: `docs/ki-tu-dac-biet/PLAN-goc.md`)

- Mục tiêu: hub tiện ích tiếng Việt, kiếm tiền **AdSense** (domain sạch, không popunder/Social Bar trước khi duyệt).
- Đi theo cụm, không dàn trải: cụm 1 **lịch âm** (đã live) → cụm 2 **kí tự đặc biệt** → sau đó chọn theo số liệu GSC (tính lương/thuế, công cụ ảnh…).
- Mốc: ~2 tuần sau khi gửi sitemap xem số trang được index; ~1 tháng xem hiển thị/click; ~tháng 2–3 xin AdSense khi ≥ 30 trang index + traffic đều.
- Không: mua backlink, dịch máy, trang chỉ khác title (doorway), hứa tính năng chưa có.
- Repo cũ `D:/project/tienichhangngay` (TanStack, chỉ ở máy cũ, không có remote) đã gom sang `docs/ki-tu-dac-biet/` — không cần nữa.
