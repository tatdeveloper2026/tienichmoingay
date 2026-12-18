import Link from "next/link";
import type { ReactNode } from "react";
import { CHON_TIEN_ICH, relatedTools, type ToolInfo } from "@/lib/seo/tools";
import { Badge, Card } from "@/components/ui/primitives";
import { ToolIcon } from "@/components/ui/ToolIcon";

/** Dấu trăng khuyết — motif nhận diện lặp lại toàn site. */
export function MoonMark({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M20.6 15.2A9.4 9.4 0 1 1 8.8 3.4a7.6 7.6 0 1 0 11.8 11.8Z" />
    </svg>
  );
}

/** Tiêu đề section editorial: trăng nhỏ + eyebrow tùy chọn + đường kẻ đôi. */
export function SectionHeading({
  id,
  eyebrow,
  children,
  className = "",
}: {
  id?: string;
  eyebrow?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      {eyebrow ? (
        <p className="flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-gold-dark uppercase">
          <MoonMark className="h-3.5 w-3.5 text-primary" />
          {eyebrow}
        </p>
      ) : null}
      <h2 id={id} className="mt-1.5 flex items-center gap-3 text-2xl font-extrabold tracking-tight sm:text-[1.7rem]">
        {!eyebrow ? <MoonMark className="h-5 w-5 shrink-0 text-primary" /> : null}
        <span>{children}</span>
        <span aria-hidden="true" className="hidden h-px flex-1 bg-gradient-to-r from-gold/70 via-line to-transparent sm:block" />
      </h2>
    </div>
  );
}

/** Accent phụ theo nhóm tiện ích — hài hòa với đỏ đô/vàng. */
const TOOL_ACCENTS: Record<string, { icon: string; bar: string; cta: string }> = {
  "/lich-am": { icon: "bg-primary/10 text-primary", bar: "bg-primary", cta: "text-primary" },
  "/lich-van-nien": { icon: "bg-gold/20 text-gold-dark", bar: "bg-gold", cta: "text-gold-dark" },
  "/doi-ngay-am-duong": { icon: "bg-jade/10 text-jade", bar: "bg-jade", cta: "text-jade" },
  "/dem-nguoc-tet": { icon: "bg-primary/10 text-primary", bar: "bg-primary", cta: "text-primary" },
  "/tinh-so-ngay": { icon: "bg-clay/10 text-clay", bar: "bg-clay", cta: "text-clay" },
  "/tra-cuu-can-chi": { icon: "bg-night/10 text-night", bar: "bg-night", cta: "text-night" },
  "/ngay-tot": { icon: "bg-jade/10 text-jade", bar: "bg-jade", cta: "text-jade" },
  "/lich-ngay-le-viet-nam": { icon: "bg-primary/10 text-primary", bar: "bg-primary", cta: "text-primary" },
  "/tinh-tuoi": { icon: "bg-gold/20 text-gold-dark", bar: "bg-gold", cta: "text-gold-dark" },
  "/dem-ngay-ky-niem": { icon: "bg-clay/10 text-clay", bar: "bg-clay", cta: "text-clay" },
  "/ngay-ram-mung-1": { icon: "bg-gold/20 text-gold-dark", bar: "bg-gold", cta: "text-gold-dark" },
};
const KI_TU_ACCENT = { icon: "bg-jade/10 text-jade", bar: "bg-jade", cta: "text-jade" };
export function toolAccent(path: string) {
  if (path === "/ki-tu-dac-biet" || path.startsWith("/ki-tu-dac-biet/")) return KI_TU_ACCENT;
  return TOOL_ACCENTS[path] ?? { icon: "bg-gold/15 text-primary", bar: "bg-gold", cta: "text-primary" };
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="mb-7">
      <p className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-gold-dark uppercase">
        <MoonMark className="h-4 w-4 text-primary" />
        {eyebrow}
        <span aria-hidden="true" className="h-px w-10 bg-gold/70" />
      </p>
      <h1 className="mt-2.5 text-[2rem] leading-tight font-extrabold tracking-tight text-night sm:text-[2.6rem]">
        {title}
      </h1>
      <p className="mt-3 max-w-2xl text-[1.05rem] leading-7 text-muted">{subtitle}</p>
      {children}
    </section>
  );
}

export function ToolCard({ tool }: { tool: ToolInfo }) {
  const accent = toolAccent(tool.path);
  return (
    <Card className="group relative h-full overflow-hidden transition duration-200 hover:-translate-y-0.5 hover:border-gold hover:shadow-[0_18px_34px_-22px_rgba(43,26,18,0.5)] focus-within:border-gold motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <span aria-hidden="true" className={`absolute inset-x-0 top-0 h-1 ${accent.bar}`} />
      <Link href={tool.path} className="flex h-full flex-col p-5 pt-6">
        <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${accent.icon}`}>
          <ToolIcon name={tool.icon} />
        </span>
        <span className="mt-3 font-bold text-night group-hover:text-primary">{tool.name}</span>
        <span className="mt-1 flex-1 text-sm leading-6 text-muted">
          {tool.description}
        </span>
        <span className={`mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold ${accent.cta}`}>
          Sử dụng ngay
          <ToolIcon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </span>
      </Link>
    </Card>
  );
}

export function RelatedTools({ currentPath }: { currentPath: string }) {
  const tools = relatedTools(currentPath);
  return (
    <section aria-labelledby="related-tools" className="mt-14">
      <SectionHeading id="related-tools" eyebrow="Đi tiếp">Tiện ích liên quan</SectionHeading>
      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {tools.map((tool) => (
          <ToolCard key={tool.path} tool={tool} />
        ))}
      </div>
    </section>
  );
}

/** "Chọn Tiện Ích" — the 10 tool cards from the brief, each linking
 * to its own route. Reused on the hub, homepage and /lich-am. */
export function ChonTienIch({ heading = "Chọn tiện ích", className = "mt-14" }: { heading?: string; className?: string }) {
  return (
    <section id="chon-tien-ich" aria-labelledby="chon-tien-ich-heading" className={className}>
      <SectionHeading id="chon-tien-ich-heading" eyebrow="Công cụ mỗi ngày">{heading}</SectionHeading>
      <p className="mt-2 max-w-3xl leading-7 text-muted">
        Mười công cụ hay dùng nhất cho ngày tháng. Bấm vào một ô để mở
        trang riêng của công cụ đó.
      </p>
      <div className="mt-5 grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 [&>*]:h-full">
        {CHON_TIEN_ICH.map((tool) => (
          <ToolCard key={tool.path} tool={tool} />
        ))}
      </div>
    </section>
  );
}

export interface SeoBlock {
  heading: string;
  paragraphs: string[];
}

/** Editorial SEO content section; long text collapses into accordions. */
export function SeoContent({
  title,
  intro,
  blocks,
}: {
  title: string;
  intro: string;
  blocks: SeoBlock[];
}) {
  return (
    <section aria-labelledby="seo-content" className="mt-14">
      <SectionHeading id="seo-content" eyebrow="Tìm hiểu thêm">{title}</SectionHeading>
      <p className="mt-3 max-w-3xl leading-7 text-muted">{intro}</p>
      <div className="mt-5 space-y-3">
        {blocks.map((block) => (
          <details
            key={block.heading}
            className="rounded-2xl border border-line bg-paper px-5 py-4 shadow-[0_2px_6px_rgba(43,26,18,0.04)]"
          >
            <summary className="flex items-center justify-between gap-4 font-semibold">
              {block.heading}
              <span aria-hidden="true" className="text-gold">+</span>
            </summary>
            <div className="mt-3 max-w-3xl space-y-3 leading-7 text-muted">
              {block.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

export interface FaqItem {
  question: string;
  /** Plain text, also used for FAQ JSON-LD. */
  answer: string;
  /** Optional visible override (e.g. client-corrected "today" text). */
  answerNode?: ReactNode;
}

export function FaqSection({ faqs }: { faqs: FaqItem[] }) {
  return (
    <section aria-labelledby="faq" className="mt-14">
      <SectionHeading id="faq" eyebrow="Giải đáp">Câu hỏi thường gặp</SectionHeading>
      <div className="mt-5 space-y-3">
        {faqs.map((faq) => (
          <details
            key={faq.question}
            className="rounded-2xl border border-line bg-paper px-5 py-4 shadow-[0_2px_6px_rgba(43,26,18,0.04)]"
          >
            <summary className="flex items-center justify-between gap-4 font-semibold">
              {faq.question}
              <span aria-hidden="true" className="text-gold">+</span>
            </summary>
            <p className="mt-3 max-w-3xl leading-7 text-muted">{faq.answerNode ?? faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Disclaimer() {
  return (
    <p className="mt-8 flex flex-wrap items-center gap-2 text-xs leading-5 text-muted">
      <Badge tone="neutral">Tham khảo</Badge>
      Thông tin ngày tốt, Can Chi và giờ hoàng đạo được tính theo lịch vạn
      niên Việt Nam (UTC+7) và mang tính tham khảo văn hóa, không phải kết
      luận khoa học tuyệt đối.
    </p>
  );
}
