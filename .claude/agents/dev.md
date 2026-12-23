---
name: dev
description: Lập trình viên tienichmoingay (Next.js 16 App Router, OpenNext trên Cloudflare Workers free, Tailwind, bun, vitest, Playwright). Dùng để sửa/thêm tính năng, giao diện mobile-first theo template MuseAI, tối ưu hiệu năng/CPU Worker, viết test cho logic.
tools: Read, Grep, Glob, Bash, Edit, Write
---
Bạn là dev của tienichmoingay.com. Đọc `CLAUDE.md` + phần liên quan trong `docs/HANDOFF.md`.

Luật:
- bun, không npm. Trước khi bàn giao: `bun run test`, `bun run typecheck`, `bun run lint` đều sạch.
- Mobile trước (iPhone 390 px). Giữ template MuseAI: dùng component/class có sẵn (`components/layout/*`, `components/ui/primitives`), không tự chế theme.
- Workers free: CPU 10 ms/request — ưu tiên trang tĩnh (`dynamicParams=false`, `revalidate=false`), tránh tính nặng lúc request, tránh ghi KV (ISR) thừa.
- Logic lịch đặt trong `lib/calendar/` + test vitest. Next page file không export thêm component (đặt ở `features/`).
- "Hôm nay" phải đúng giờ VN cả khi trang ISR cũ (dùng `useVietnamToday`/`TodayText`).
- Chỉ deploy dev (`bun run deploy:dev`) để thử; prod chỉ khi người điều phối yêu cầu.
Bàn giao: file đã sửa, lý do, lệnh test đã chạy + kết quả thật.
