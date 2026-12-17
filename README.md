# tienichmoingay.com — Next.js source

Frontend production-ready cho tienichmoingay.com theo chuẩn SEO-first,
security-by-design, server-ready (xem `FRONTEND-ARCHITECTURE-STANDARDS.md`
trong gói triển khai). Dữ liệu lịch âm là dữ liệu thật tính bằng thuật
toán thiên văn cho múi giờ Việt Nam (UTC+7), không phải mock data.

## Stack

- Next.js App Router (React Server Components mặc định, Client
  Components chỉ cho tương tác thật)
- TypeScript strict (`strict`, `noUncheckedIndexedAccess`,
  `exactOptionalPropertyTypes`)
- Tailwind CSS v4, UI primitives tự dựng kiểu shadcn/ui trong
  `components/ui` (không thêm thư viện nặng)
- Zod validate mọi input: route params, form, lựa chọn của tool
- Vitest cho lõi lịch (`tests/calendar.test.ts`)

## Chạy local

Yêu cầu Node.js >= 20.9.

```bash
npm install     # .npmrc đã cấu hình legacy-peer-deps cho npm 10
npm run dev     # http://localhost:3000
```

Kiểm tra trước khi commit/deploy:

```bash
npm run typecheck
npm run lint
npm test
npm run build
npm run start   # chạy bản production local
```

## Deploy Vercel

1. Đẩy source lên Git repository, import vào Vercel (framework preset
   Next.js được nhận tự động, không cần cấu hình build command).
2. Đặt biến môi trường `NEXT_PUBLIC_SITE_URL=https://tienichmoingay.com`
   (và các biến tùy chọn trong `.env.example` khi đã có tài khoản).
3. Gắn domain `tienichmoingay.com`, cấu hình `www` redirect 301 về
   domain chính không www. HTTPS/HSTS do Vercel + header trong
   `next.config.ts` đảm nhiệm.
4. Sau deploy: nộp `https://tienichmoingay.com/sitemap.xml` vào Google
   Search Console, kiểm tra schema bằng Rich Results Test, đo
   PageSpeed Insights (mobile) cho các trang chính.

## Cấu trúc thư mục

```
app/                  Routes (App Router), layout, sitemap.ts, robots.ts,
                      error.tsx, not-found.tsx, loading.tsx
components/
  layout/             Header, Footer, Breadcrumb, AdSlot, Sections
  ui/                 Primitives kiểu shadcn/ui (Button, Card, Input…)
  seo/                JsonLd renderer an toàn
features/             Mỗi tool một module client/server riêng:
  lunar-calendar/     Lịch tháng, lịch năm, hero hôm nay, chi tiết ngày
  ngay-tot/  doi-ngay/  dem-nguoc-tet/  tinh-so-ngay/
  tra-cuu-can-chi/  lich-ngay-le/  tinh-tuoi/
  dem-ngay-ky-niem/  lien-he/
lib/
  calendar/           Business logic thuần: thuật toán âm lịch Hồ Ngọc
                      Đức (UTC+7), Can Chi/nạp âm/trực, tiết khí Meeus,
                      ngày lễ, chấm điểm ngày tốt, format
  services/           Service layer — UI gọi qua đây; thay bằng API sau
                      này mà không viết lại UI
  seo/                Site config, inventory route/tool, metadata builder,
                      JSON-LD builders, nội dung SEO/FAQ từng trang
  validation/         Zod schemas cho params/form/input
public/               Brand assets (logo, favicon, icons, og/), ads.txt,
                      site.webmanifest
tests/                Test lõi lịch + tính tuổi/kỷ niệm/ngày lễ
```

## Routes (19)

`/`, `/lich-am`, `/lich-van-nien`, `/ngay-tot`, `/doi-ngay-am-duong`,
`/tien-ich`, `/ngay-ram-mung-1`, `/dem-nguoc-tet`, `/lich-am/[year]`
(1900–2100, ngoài khoảng hoặc sai định dạng trả 404 thật),
`/tinh-so-ngay`, `/tra-cuu-can-chi`, `/lich-ngay-le-viet-nam`,
`/tinh-tuoi`, `/dem-ngay-ky-niem`, `/gioi-thieu`, `/lien-he`,
`/chinh-sach-bao-mat`, `/dieu-khoan-su-dung`, và trang 404.

Mỗi route có 1 H1, breadcrumb, title/meta/canonical/OG riêng (tập
trung trong `lib/seo/site.ts`), JSON-LD khớp nội dung thật, internal
links và nội dung SEO/FAQ riêng. Trang phụ thuộc "hôm nay" dùng ISR
(revalidate 30–60 phút) để HTML ban đầu luôn chứa ngày hiện tại tại
Việt Nam; trang năm là SSG (pre-render năm lân cận, generate on
demand cho năm còn lại). Sitemap chỉ liệt kê trang năm có nội dung
thật (năm trước đến 2 năm tới), không sinh hàng loạt trang mỏng.

## Thêm tool mới theo chuẩn

1. Thêm route vào `lib/seo/site.ts` (title/meta/canonical) và tool vào
   inventory `lib/seo/tools.ts` (nav, tìm kiếm, thẻ tiện ích, sitemap
   tự cập nhật theo inventory).
2. Tạo `features/<ten-tool>/` chứa component tương tác (Client
   Component chỉ khi cần), logic thuần đặt trong `lib/`, schema Zod
   trong `lib/validation/schemas.ts`, truy cập dữ liệu qua
   `lib/services/`.
3. Tạo `app/<slug>/page.tsx` là Server Component: breadcrumb, H1,
   nội dung chính render server, JSON-LD, SEO content/FAQ riêng,
   ad placeholder giữ sẵn không gian, đủ loading/empty/success/error
   states.
4. Viết test cho logic tính toán mới, chạy
   `typecheck && lint && test && build`, kiểm tra route trả 200 và
   HTML chứa H1/meta/canonical/JSON-LD trước khi bàn giao.

## Bảo mật

- Security headers + CSP trong `next.config.ts` (không
  `unsafe-eval`; khi bật AdSense cần mở thêm domain quảng cáo của
  Google cho `script-src`/`frame-src`/`img-src`/`connect-src`, cân
  nhắc chuyển sang CSP dùng nonce qua middleware).
- Không secrets trong frontend; biến môi trường chỉ dùng
  `NEXT_PUBLIC_*` không nhạy cảm (xem `.env.example`).
- Không `eval`/`new Function`; `dangerouslySetInnerHTML` chỉ dùng cho
  JSON-LD tự sinh đã escape trong `components/seo/JsonLd.tsx`.
- Mọi input (params, form, lựa chọn) qua Zod; form liên hệ không lưu
  dữ liệu, chỉ mở mailto/sao chép phía client.
- `error.tsx`/`not-found.tsx` không lộ stack trace.

## Placeholder chờ chủ site xác nhận (chưa phải production hoàn chỉnh)

- `public/ads.txt`: Publisher ID vẫn là mẫu `pub-XXXXXXXXXXXXXXXX`
  (đang comment) — thay ID AdSense thật và bỏ comment trước khi bật
  quảng cáo; các vị trí quảng cáo hiện là placeholder giữ sẵn không
  gian chống layout shift.
- Email liên hệ `lienhe@tienichmoingay.com` lấy từ footer template,
  chờ chủ site xác nhận là hộp thư thật.
- Nội dung Chính sách bảo mật / Điều khoản sử dụng là bản soạn sẵn,
  có gắn nhãn minh bạch trên trang, chờ chủ site rà soát.
- Chưa nối domain/hosting thật, Google Search Console, Analytics,
  CMP cookie (nếu có traffic EEA/UK/Thụy Sĩ) và mã quảng cáo thật.
- Nội dung SEO hiện ở mức section/FAQ cho từng trang; bài dài chuyên
  sâu cho từng từ khóa là bước tiếp theo nếu muốn cạnh tranh mạnh hơn.

## Bàn giao

Đọc `docs/HANDOFF.md` trước khi làm tiếp (trạng thái, deploy Cloudflare, việc còn dở, plan). Dùng **bun**, không npm.
