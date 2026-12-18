import Image from "next/image";
import Link from "next/link";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/seo/site";
import { CHON_TIEN_ICH } from "@/lib/seo/tools";
import { MoonMark } from "@/components/layout/Sections";
import { todayInVietnam } from "@/lib/calendar/lunar";

export function Footer() {
  const year = todayInVietnam().year;
  return (
    <footer className="pattern-coins mt-16 bg-night text-ivory">
      <div aria-hidden="true" className="h-1 bg-primary" />
      <div aria-hidden="true" className="h-px bg-gold/80" />
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <Image src="/logo-mark.png" alt="" width={36} height={36} className="h-10 w-10 rounded-lg ring-1 ring-gold/70 ring-offset-2 ring-offset-night" />
            <span className="flex items-center gap-1.5 font-serif text-xl font-bold">{SITE_NAME}<MoonMark className="h-4 w-4 text-gold" /></span>
          </div>
          <p className="mt-3 max-w-sm text-sm leading-6 text-ivory/80">
            {SITE_TAGLINE}. Tra cứu lịch âm, lịch vạn niên, ngày tốt và các
            tiện ích ngày tháng miễn phí, tính theo múi giờ Việt Nam (UTC+7).
          </p>
          <p className="mt-3 text-xs leading-5 text-ivory/65">
            Thông tin ngày tốt, Can Chi và phong thủy trên website mang tính
            tham khảo theo lịch vạn niên, không phải kết luận khoa học tuyệt đối.
          </p>
        </div>

        <nav aria-label="Tiện ích lịch">
          <h2 className="flex items-center gap-2 text-sm font-bold tracking-[0.16em] text-gold uppercase"><MoonMark className="h-3.5 w-3.5" />Tiện ích</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {CHON_TIEN_ICH.map((tool) => (
              <li key={tool.path}>
                <Link href={tool.path} className="text-ivory/80 hover:text-gold">
                  {tool.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/ki-tu-dac-biet" className="text-ivory/80 hover:text-gold">
                Kí tự đặc biệt
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Thông tin website">
          <h2 className="flex items-center gap-2 text-sm font-bold tracking-[0.16em] text-gold uppercase"><MoonMark className="h-3.5 w-3.5" />Website</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/gioi-thieu" className="text-ivory/80 hover:text-gold">Giới thiệu</Link></li>
            <li><Link href="/lien-he" className="text-ivory/80 hover:text-gold">Liên hệ</Link></li>
            <li><Link href="/chinh-sach-bao-mat" className="text-ivory/80 hover:text-gold">Chính sách bảo mật</Link></li>
            <li><Link href="/dieu-khoan-su-dung" className="text-ivory/80 hover:text-gold">Điều khoản sử dụng</Link></li>
            <li><Link href="/gioi-thieu#nguon-anh" className="text-ivory/80 hover:text-gold">Nguồn ảnh</Link></li>
            <li><Link href="/tien-ich" className="text-ivory/80 hover:text-gold">Tất cả tiện ích</Link></li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-ivory/15">
        <p className="mx-auto w-full max-w-6xl px-4 py-4 text-xs text-ivory/60 sm:px-6">
          © {year} {SITE_NAME} — tienichmoingay.com
        </p>
      </div>
    </footer>
  );
}
