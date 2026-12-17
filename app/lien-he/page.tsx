import type { Metadata } from "next";
import { Breadcrumb, homeBreadcrumb } from "@/components/layout/Breadcrumb";
import { PageHero, RelatedTools } from "@/components/layout/Sections";
import { JsonLd } from "@/components/seo/JsonLd";
import { ContactForm } from "@/features/lien-he/ContactForm";
import { webPageJsonLd } from "@/lib/seo/jsonld";
import { CONTACT_EMAIL, ROUTES, buildMetadata } from "@/lib/seo/site";

export const metadata: Metadata = buildMetadata(ROUTES.lienHe!);

export default function LienHePage() {
  return (
    <>
      <JsonLd data={webPageJsonLd({ path: "/lien-he", name: ROUTES.lienHe!.title, description: ROUTES.lienHe!.description, breadcrumbs: homeBreadcrumb("Liên Hệ", "/lien-he") })} />
      <Breadcrumb items={homeBreadcrumb("Liên Hệ", "/lien-he")} />
      <PageHero eyebrow="Về chúng tôi" title="Liên Hệ" subtitle="Góp ý, báo lỗi dữ liệu lịch hoặc đề xuất tiện ích mới. Form dưới đây mở ứng dụng email của bạn và không lưu dữ liệu trên website." />
      <p className="mb-6 text-sm text-muted">
        Email: <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-primary">{CONTACT_EMAIL}</a>
        {" "}· Chúng tôi thường trả lời trong vòng 2–3 ngày làm việc.
      </p>
      <ContactForm />
      <RelatedTools currentPath="/lien-he" />
    </>
  );
}
