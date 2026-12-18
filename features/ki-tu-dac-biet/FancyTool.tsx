"use client";

import { Badge, Button, Card, Input, Label, cn } from "@/components/ui/primitives";
import { ToolIcon } from "@/components/ui/ToolIcon";
import { charCount } from "@/lib/fancy";
import { useFancyTool, type FancyToolConfig } from "./useFancyTool";

/** Chữ kiểu dài (Unicode toán học, dấu kết hợp) phải xuống dòng, không tràn ngang. */
const fancyTextClass = "text-xl leading-snug text-night [overflow-wrap:anywhere] select-all";

function ResultRow({
  label,
  text,
  counters,
  favorite,
  onCopy,
  onToggleFavorite,
}: {
  label: string;
  text: string;
  counters: { game: { id: string; name: string; maxChars: number }; count: number; over: boolean }[];
  favorite: boolean;
  onCopy: () => void;
  onToggleFavorite: () => void;
}) {
  return (
    <li>
      <Card className="flex h-full flex-col p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold tracking-wide text-gold-dark uppercase">{label}</span>
          {counters.length ? (
            <span className="flex flex-wrap gap-1.5">
              {counters.map((c) => (
                <Badge key={c.game.id} tone={c.over ? "red" : "neutral"}>
                  {c.game.name} {c.count}/{c.game.maxChars}
                  {c.over ? " · quá dài" : ""}
                </Badge>
              ))}
            </span>
          ) : null}
        </div>
        <p className={cn("mt-2 flex-1", fancyTextClass)}>{text}</p>
        <div className="mt-3 flex gap-2">
          <Button type="button" className="flex-1" onClick={onCopy}>
            <ToolIcon name="copy" className="h-4 w-4" /> Copy
          </Button>
          <Button
            type="button"
            variant="secondary"
            aria-pressed={favorite}
            aria-label={favorite ? "Bỏ khỏi danh sách đã lưu" : "Lưu vào danh sách đã lưu"}
            onClick={onToggleFavorite}
            className="min-w-11 px-3"
          >
            <ToolIcon name="star" className={cn("h-5 w-5", favorite ? "fill-gold text-gold-dark" : "text-muted")} />
          </Button>
        </div>
      </Card>
    </li>
  );
}

export function FancyTool({ config }: { config: FancyToolConfig }) {
  const tool = useFancyTool(config);
  const showInvisible = config.games.length > 0 || config.slug === "khoang-trang";

  const row = (key: string, label: string, text: string) => (
    <ResultRow
      key={key}
      label={label}
      text={text}
      counters={tool.lengthCheck(text)}
      favorite={tool.isFavorite(text)}
      onCopy={() => void tool.copy(text)}
      onToggleFavorite={() => tool.toggleFavorite(text)}
    />
  );

  return (
    <div className="space-y-5">
      <Card className="p-5 sm:p-6">
        <Label htmlFor="kitu-name">Gõ tên hoặc chữ của bạn</Label>
        <Input
          id="kitu-name"
          value={tool.name}
          onChange={(e) => tool.setName(e.target.value)}
          autoComplete="off"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="done"
          placeholder="Ví dụ: Bảo Anh"
        />
        <p className="mt-1.5 text-xs text-muted">
          {charCount(tool.name)}/{tool.maxName} ký tự. Chữ bạn gõ chỉ xử lý trên máy bạn, không gửi đi đâu.
        </p>

        <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Dấu tiếng Việt">
          <Button
            type="button"
            variant={tool.viMode === "keep" ? "primary" : "secondary"}
            aria-pressed={tool.viMode === "keep"}
            onClick={() => tool.setViMode("keep")}
          >
            Giữ dấu
          </Button>
          <Button
            type="button"
            variant={tool.viMode === "strip" ? "primary" : "secondary"}
            aria-pressed={tool.viMode === "strip"}
            onClick={() => tool.setViMode("strip")}
          >
            Bỏ dấu
          </Button>
        </div>
        <p className="mt-2 text-sm leading-6 text-muted">
          {tool.viMode === "keep"
            ? "Chữ có dấu tiếng Việt giữ nguyên dạng thường vì bộ chữ kiểu không có chữ có dấu. Chọn Bỏ dấu để cả tên đổi kiểu đồng đều."
            : "Đã bỏ dấu để mọi chữ đổi kiểu đồng đều."}
        </p>

        <fieldset className="mt-5">
          <legend className="mb-1.5 text-sm font-semibold">Khung trang trí</legend>
          <div className="flex flex-wrap gap-2">
            {tool.frames.map(([l, r], index) => (
              <button
                key={`${l}${r}`}
                type="button"
                aria-pressed={tool.frame === index}
                onClick={() => tool.setFrame(index)}
                className={cn(
                  "min-h-11 min-w-11 rounded-xl border px-3 py-2 text-base font-semibold transition-colors",
                  tool.frame === index
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-line bg-surface text-ink hover:border-gold",
                )}
              >
                {index === 0 ? "Không" : `${l}…${r}`}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="mt-5 flex flex-wrap gap-2">
          <Button type="button" variant="secondary" onClick={tool.reroll}>
            <ToolIcon name="shuffle" className="h-4 w-4" /> Tạo ngẫu nhiên
          </Button>
          {showInvisible ? (
            <Button type="button" variant="ghost" onClick={() => void tool.copyInvisibleSpace()}>
              <ToolIcon name="copy" className="h-4 w-4" /> Copy khoảng trắng tàng hình
            </Button>
          ) : null}
        </div>

        {tool.games.length ? (
          <p className="mt-4 text-xs leading-5 text-muted">
            Giới hạn tên:{" "}
            {tool.games.map((g) => `${g.name} ${g.maxChars} ký tự`).join(", ")} — theo nhiều trang hướng dẫn
            tại Việt Nam, chưa có xác nhận chính thức từ nhà phát hành. Hãy dán thử trong game trước khi đổi tên có
            tính phí.
          </p>
        ) : null}
      </Card>

      {tool.randomResults.length ? (
        <section aria-labelledby="kitu-random">
          <h2 id="kitu-random" className="mb-3 text-lg font-bold text-night">Gợi ý ngẫu nhiên</h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {tool.randomResults.map((r, i) => row(`rand-${i}`, r.styleName, r.text))}
          </ul>
        </section>
      ) : null}

      <section aria-labelledby="kitu-results">
        <h2 id="kitu-results" className="mb-3 text-lg font-bold text-night">15 kiểu chữ cho tên của bạn</h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {tool.results.map((r) => row(r.styleId, r.styleName, r.text))}
        </ul>
      </section>

      {tool.favorites.length ? (
        <section aria-labelledby="kitu-favs">
          <h2 id="kitu-favs" className="mb-3 text-lg font-bold text-night">
            Đã lưu ({tool.favorites.length})
          </h2>
          <p className="mb-3 text-sm text-muted">Danh sách lưu trên trình duyệt của máy này.</p>
          <ul className="grid gap-3 sm:grid-cols-2">
            {tool.favorites.map((t) => row(`fav-${t}`, "Đã lưu", t))}
          </ul>
        </section>
      ) : null}

    </div>
  );
}
