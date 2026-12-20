import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb, homeBreadcrumb } from "@/components/layout/Breadcrumb";
import { PageHero, RelatedTools } from "@/components/layout/Sections";
import { JsonLd } from "@/components/seo/JsonLd";
import { webPageJsonLd } from "@/lib/seo/jsonld";
import { ROUTES, SITE_NAME, buildMetadata } from "@/lib/seo/site";
import { Card } from "@/components/ui/primitives";
import { VietLandscape } from "@/components/ui/VietLandscape";
import { PhotoFigure } from "@/components/ui/PhotoFigure";
import { ALL_PHOTOS, PHOTOS } from "@/lib/photos";

export const metadata: Metadata = buildMetadata(ROUTES.gioiThieu!);

export default function GioiThieuPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd({ path: "/gioi-thieu", name: ROUTES.gioiThieu!.title, description: ROUTES.gioiThieu!.description, breadcrumbs: homeBreadcrumb("Giới Thiệu", "/gioi-thieu") })} />
      <Breadcrumb items={homeBreadcrumb("Giới Thiệu", "/gioi-thieu")} />
      <PageHero eyebrow="Về chúng tôi" title="Giới Thiệu Tiện Ích Mỗi Ngày" subtitle="Công cụ trực tuyến miễn phí cho nhu cầu hằng ngày của người Việt: tra lịch âm, lịch vạn niên và tạo kí tự đặc biệt, chữ đẹp." />
      <figure className="double-frame mb-8 overflow-hidden rounded-[1.6rem]">
        <VietLandscape className="block h-44 w-full sm:h-60" />
      </figure>
      <div className="max-w-3xl space-y-5 leading-7 text-muted">
        <p>{SITE_NAME} (tienichmoingay.com) cung cấp các tiện ích tra cứu lịch âm, lịch vạn niên, ngày tốt, đổi ngày âm dương, đếm ngược Tết, tính số ngày và tra cứu Can Chi. Mọi công cụ đều miễn phí và không yêu cầu đăng ký tài khoản.</p>
        <p>Ngày âm trên website được tính bằng thuật toán thiên văn cho múi giờ Việt Nam (UTC+7) — cùng phương pháp của lịch vạn niên Việt Nam — và tra cứu được từ năm 1900 đến 2100. Chúng tôi không dùng dữ liệu mẫu để hiển thị ngày âm thực tế.</p>
        <p>Thông tin ngày tốt, Can Chi, giờ hoàng đạo và ngũ hành mang tính tham khảo văn hóa theo lịch vạn niên, không phải kết luận khoa học tuyệt đối và không thay thế tư vấn chuyên môn cho các quyết định quan trọng.</p>
        <p>
          Nhóm thứ hai là{" "}
          <Link href="/ki-tu-dac-biet" className="font-semibold text-primary">kí tự đặc biệt</Link>: công cụ đổi chữ
          thành các kiểu Unicode (in đậm, viết tay, chữ nhỏ…), kho ký hiệu và mẫu tên có sẵn cho tên game, TikTok,
          Facebook. Công cụ chạy ngay trên trình duyệt, chữ bạn gõ không được gửi về máy chủ; danh sách tên đã lưu nằm
          trên máy của bạn.
        </p>
        <p>
          Ký hiệu có thể hiển thị khác nhau tùy điện thoại, ứng dụng và game, và mỗi game có quy định tên riêng. Chúng
          tôi chỉ ghi giới hạn độ dài khi có nguồn, và ghi rõ khi con số chưa được xác nhận chính thức. Hãy dán thử trước
          khi xác nhận đổi tên.
        </p>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {[
          ["Lịch đúng giờ Việt Nam", "Tính theo UTC+7, xử lý đúng tháng nhuận và tiết khí."],
          ["Miễn phí, không đăng ký", "Mở trang là dùng, từ tra lịch đến tạo chữ đẹp, copy 1 chạm."],
          ["Nhanh trên di động", "Thiết kế mobile-first, nội dung chính hiển thị ngay."],
        ].map(([title, text]) => (
          <Card key={title} className="p-5">
            <h2 className="font-bold">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
          </Card>
        ))}
      </div>
      <section aria-labelledby="canh-quan-viet-nam" className="mt-12">
        <h2 id="canh-quan-viet-nam" className="font-serif text-2xl font-bold">Cảnh quan Việt Nam qua ống kính</h2>
        <p className="mt-2 max-w-3xl leading-7 text-muted">
          Bên cạnh minh họa vẽ tay, website dùng một số ảnh chụp thật về cảnh quan và
          đời sống Việt Nam — từ vịnh Hạ Long, Tam Cốc đến chợ nổi miền Tây — để mỗi
          lần tra lịch cũng là một lần ngắm quê hương.
        </p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <PhotoFigure photo={PHOTOS.haLong} imgClassName="h-56" sizes="(max-width: 640px) 100vw, 50vw" />
          <PhotoFigure photo={PHOTOS.tamCoc} imgClassName="h-56" sizes="(max-width: 640px) 100vw, 50vw" />
          <PhotoFigure photo={PHOTOS.tranQuoc} imgClassName="h-56 object-[50%_30%]" sizes="(max-width: 640px) 100vw, 50vw" />
          <PhotoFigure photo={PHOTOS.mekong} imgClassName="h-56" sizes="(max-width: 640px) 100vw, 50vw" />
        </div>
      </section>
      <section aria-labelledby="nguon-anh" className="mt-12">
        <h2 id="nguon-anh" className="font-serif text-2xl font-bold">Nguồn ảnh</h2>
        <p className="mt-2 max-w-3xl leading-7 text-muted">
          Ảnh chụp trên website lấy từ Pexels theo Pexels License (dùng miễn phí cho
          mục đích thương mại, không bắt buộc ghi nguồn). Chúng tôi vẫn ghi tên tác
          giả dưới mỗi ảnh và liệt kê đầy đủ tại đây. Minh họa trăng, cảnh quan và
          12 con giáp là hình vector do website tự dựng.
        </p>
        <ul className="mt-4 space-y-2 text-sm leading-6 text-muted">
          {ALL_PHOTOS.map((photo) => (
            <li key={photo.id}>
              <span className="font-semibold text-ink/80">{photo.title}</span> — ảnh của{" "}
              {photo.author},{" "}
              <a href={photo.sourceUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary">
                xem tại Pexels
              </a>{" "}
              ({photo.license}).
            </li>
          ))}
        </ul>
      </section>
      <p className="mt-8 text-sm">
        Góp ý hoặc báo lỗi dữ liệu: <Link href="/lien-he" className="font-semibold text-primary">liên hệ với chúng tôi</Link>.
      </p>
      <RelatedTools currentPath="/gioi-thieu" />
    </>
  );
}
