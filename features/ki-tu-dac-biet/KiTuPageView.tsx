import Link from "next/link";
import { AdSlot } from "@/components/layout/AdSlot";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { FaqSection, PageHero, SectionHeading, SeoContent, ToolCard } from "@/components/layout/Sections";
import { JsonLd } from "@/components/seo/JsonLd";
import { Badge } from "@/components/ui/primitives";
import { faqJsonLd, webPageJsonLd } from "@/lib/seo/jsonld";
import { PUBLISHED_TOOL_PAGES, TOOL_BASE, getToolPage, toolPath } from "@/lib/ki-tu/pages";
import { HUB_NAME, kiTuBreadcrumb, kiTuToolInfo } from "@/lib/ki-tu/seo";
import { getSymbolGroup } from "@/lib/ki-tu/symbols";
import type { ToolPage } from "@/lib/ki-tu/types";
import { CopyArea } from "./CopyArea";
import { CopyToast } from "./CopyToast";
import { FancyTool } from "./FancyTool";

const TOP_SAMPLES = 12;

function SampleList({ samples }: { samples: string[] }) {
  return (
    <CopyArea className="mt-5">
      <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {samples.map((sample) => (
          <li key={sample}>
            <button
              type="button"
              data-copy={sample}
              className="flex min-h-12 w-full items-center justify-between gap-3 rounded-xl border border-line bg-surface px-4 py-2.5 text-left transition-colors hover:border-gold active:bg-ivory"
            >
              <span className="min-w-0 text-lg leading-snug text-night [overflow-wrap:anywhere]">{sample}</span>
              <span className="shrink-0 text-xs font-semibold text-primary">Copy</span>
            </button>
          </li>
        ))}
      </ul>
    </CopyArea>
  );
}

/** Trang công cụ kí tự đặc biệt (trụ + trang con). Server component:
 * mẫu, ký hiệu, hướng dẫn, FAQ đều nằm trong HTML; chỉ công cụ là client. */
export function KiTuPageView({ page }: { page: ToolPage }) {
  const path = toolPath(page.slug);
  const breadcrumbs = kiTuBreadcrumb(page);
  const faqs = page.faqs.map((f) => ({ question: f.q, answer: f.a }));
  const symbolGroups = page.symbolGroups
    .map(getSymbolGroup)
    .filter((g): g is NonNullable<typeof g> => Boolean(g));
  const children = PUBLISHED_TOOL_PAGES.filter((p) => p.slug);
  const top = page.samples.slice(0, TOP_SAMPLES);
  const rest = page.samples.slice(TOP_SAMPLES);
  const related = page.related
    .map((slug) => getToolPage(slug))
    .filter((p): p is ToolPage => Boolean(p));

  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          path,
          name: page.metaTitle,
          description: page.metaDescription,
          breadcrumbs,
          application: true,
        })}
      />
      <JsonLd data={faqJsonLd(faqs)} />
      <Breadcrumb items={breadcrumbs} />
      <PageHero eyebrow={page.slug ? HUB_NAME : "Chữ đẹp & ký hiệu"} title={page.h1} subtitle={page.intro} />

      {/* Most visitors want a ready-made name to copy, not to type their
          own: the best samples go on the first iPhone screen, the tool
          follows, the rest of the list after it. */}
      <section aria-labelledby="kitu-top" className="mb-10">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <SectionHeading id="kitu-top" eyebrow="Copy 1 chạm">Mẫu hay, bấm là copy</SectionHeading>
          <a href="#tao-ten" className="text-sm font-semibold text-primary">Tự tạo tên của bạn ↓</a>
        </div>
        <SampleList samples={top} />
      </section>

      <div id="tao-ten" className="scroll-mt-20" />
      <FancyTool
        config={{
          slug: page.slug,
          defaultName: page.defaultName,
          defaultViMode: page.defaultViMode,
          featuredStyles: page.featuredStyles,
          defaultFrame: page.defaultFrame,
          games: page.games,
        }}
      />

      <AdSlot slot="ki-tu-after-tool" variant="in-content" className="mt-10" />

      {!page.slug ? (
        <section aria-labelledby="kitu-pages" className="mt-12">
          <SectionHeading id="kitu-pages" eyebrow="Chọn theo nhu cầu">Kí tự đặc biệt theo từng game, mạng xã hội</SectionHeading>
          <div className="mt-5 grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 lg:grid-cols-3 [&>*]:h-full">
            {children.map((p) => (
              <ToolCard key={p.slug} tool={kiTuToolInfo(p)} />
            ))}
          </div>
        </section>
      ) : null}

      {rest.length ? (
        <section aria-labelledby="kitu-samples" className="mt-12">
          <SectionHeading id="kitu-samples" eyebrow="Copy 1 chạm">Thêm {rest.length} mẫu có sẵn</SectionHeading>
          <p className="mt-2 max-w-3xl leading-7 text-muted">Bấm vào một mẫu để copy, rồi dán vào nơi bạn cần.</p>
          <SampleList samples={rest} />
        </section>
      ) : null}

      {symbolGroups.length ? (
        <section aria-labelledby="kitu-symbols" className="mt-12">
          <SectionHeading id="kitu-symbols" eyebrow="Ký hiệu">Ký hiệu đẹp theo nhóm</SectionHeading>
          <p className="mt-2 max-w-3xl leading-7 text-muted">
            Bấm một ký hiệu để copy. Ký hiệu hiện thành ô vuông nghĩa là font của máy hoặc game không có ký tự đó.
          </p>
          <CopyArea className="mt-5 space-y-5">
            {symbolGroups.map((group) => (
              <div key={group.id}>
                <h3 className="mb-2 font-bold text-night">{group.name}</h3>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item.label ?? item.char}>
                      <button
                        type="button"
                        data-copy={item.char}
                        aria-label={item.label ? `Copy ${item.label}` : `Copy ${item.char}`}
                        className="flex min-h-12 min-w-12 items-center justify-center rounded-xl border border-line bg-surface px-3 text-xl text-night transition-colors hover:border-gold active:bg-ivory"
                      >
                        {item.label ? <span className="text-sm font-semibold">{item.label}</span> : item.char}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </CopyArea>
        </section>
      ) : null}

      <SeoContent
        title={`Hướng dẫn: ${page.keyword}`}
        intro="Cách dùng công cụ và mẹo để ký hiệu hiển thị đúng ở nơi bạn dán."
        blocks={page.guide.map((g) => ({ heading: g.title, paragraphs: g.body }))}
      />

      {page.slug && related.length ? (
        <section aria-labelledby="kitu-related" className="mt-14">
          <SectionHeading id="kitu-related" eyebrow="Đi tiếp">Xem thêm kí tự đặc biệt</SectionHeading>
          <div className="mt-5 grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 lg:grid-cols-4 [&>*]:h-full">
            {related.map((p) => (
              <ToolCard key={p.slug || "hub"} tool={kiTuToolInfo(p)} />
            ))}
          </div>
          <p className="mt-4 text-sm">
            <Link href={TOOL_BASE} className="font-semibold text-primary">
              Tất cả kí tự đặc biệt →
            </Link>
          </p>
        </section>
      ) : null}

      <FaqSection faqs={faqs} />

      <p className="mt-8 flex flex-wrap items-center gap-2 text-xs leading-5 text-muted">
        <Badge tone="neutral">Lưu ý</Badge>
        Ký hiệu có thể hiện khác nhau tuỳ game, ứng dụng và điện thoại. Hãy dán thử trước khi xác nhận tên. Công
        cụ chạy trên trình duyệt, chữ bạn gõ không được gửi về máy chủ.
      </p>
      <CopyToast />
    </>
  );
}
