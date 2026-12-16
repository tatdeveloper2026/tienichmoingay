import type { Metadata } from "next";
import Link from "next/link";
import { buttonLinkClass } from "@/components/ui/primitives";
import { TOOLS } from "@/lib/seo/tools";
import { ToolIcon } from "@/components/ui/ToolIcon";

export const metadata: Metadata = {
  title: "Không tìm thấy trang | Tiện Ích Mỗi Ngày",
  description: "Trang bạn tìm không tồn tại. Quay lại trang chủ hoặc chọn một tiện ích lịch bên dưới.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="mx-auto max-w-2xl py-10 text-center">
      <p className="font-serif text-7xl font-bold text-primary">404</p>
      <h1 className="mt-4 text-3xl font-extrabold">Không tìm thấy trang</h1>
      <p className="mt-3 leading-7 text-muted">
        Đường dẫn có thể đã thay đổi hoặc không tồn tại. Bạn có thể quay lại
        trang chủ hoặc mở một tiện ích lịch dưới đây.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href="/" className={buttonLinkClass("primary")}>
          Về trang chủ
        </Link>
        <Link href="/lich-am" className={buttonLinkClass("secondary")}>
          Xem lịch âm hôm nay
        </Link>
      </div>
      <ul className="mt-10 grid gap-2 text-left sm:grid-cols-2">
        {TOOLS.slice(0, 6).map((tool) => (
          <li key={tool.path}>
            <Link
              href={tool.path}
              className="flex min-h-11 items-center gap-3 rounded-xl border border-line bg-surface px-4 py-2 text-sm font-semibold hover:border-gold hover:text-primary"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gold/15 text-primary"><ToolIcon name={tool.icon} className="h-4.5 w-4.5" /></span>
              {tool.name}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
