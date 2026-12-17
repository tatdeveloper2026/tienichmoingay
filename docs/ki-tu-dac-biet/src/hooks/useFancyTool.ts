/**
 * Toàn bộ state + logic của trang công cụ, KHÔNG có giao diện.
 * Giao diện (template Lovable) chỉ cần gọi hook này và render.
 */
import { useCallback, useEffect, useMemo, useState } from "react";
import type { ToolPage, ViMode } from "@/data/types";
import { GAMES } from "@/data/games";
import { FRAMES, INVISIBLE_SPACE, charCount, renderAll, renderRandom } from "@/lib/fancy";
import { copyText, trackCopy } from "@/lib/copy";

const FAV_KEY = "tihn_favs";
const MAX_NAME = 24;

export type CopyStatus = { text: string; ok: boolean } | null;

function readFavs(): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(FAV_KEY) ?? "[]");
    return Array.isArray(v) ? v.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

export function useFancyTool(page: ToolPage, initialName?: string) {
  const [name, setNameRaw] = useState((initialName ?? page.defaultName).slice(0, MAX_NAME));
  const [viMode, setViMode] = useState<ViMode>(page.defaultViMode);
  const [frame, setFrame] = useState(page.defaultFrame);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [randomSeed, setRandomSeed] = useState(0);
  const [lastCopy, setLastCopy] = useState<CopyStatus>(null);

  // localStorage chỉ có ở client → đọc sau khi mount (tránh lệch SSR/hydrate).
  useEffect(() => setFavorites(readFavs()), []);

  const setName = useCallback((v: string) => setNameRaw(v.slice(0, MAX_NAME)), []);
  const effectiveName = name.trim() || "Tên bạn";

  const results = useMemo(
    () => renderAll(effectiveName, page.featuredStyles, { viMode, frame }),
    [effectiveName, page.featuredStyles, viMode, frame],
  );

  const randomResults = useMemo(
    () => (randomSeed === 0 ? [] : renderRandom(effectiveName, 10, viMode)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [randomSeed, effectiveName, viMode],
  );

  const games = page.games.map((id) => GAMES[id]);
  /** Độ dài so với giới hạn từng game, cho 1 chuỗi bất kỳ. */
  const lengthCheck = useCallback(
    (text: string) => {
      const n = charCount(text);
      return games.map((g) => ({ game: g, count: n, over: n > g.maxChars }));
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [page.games],
  );

  const copy = useCallback(
    async (text: string, styleId = "raw") => {
      const ok = await copyText(text);
      setLastCopy({ text, ok });
      if (ok) trackCopy(styleId, page.slug);
      return ok;
    },
    [page.slug],
  );

  const toggleFavorite = useCallback((text: string) => {
    setFavorites((prev) => {
      const next = prev.includes(text) ? prev.filter((t) => t !== text) : [text, ...prev].slice(0, 100);
      try {
        localStorage.setItem(FAV_KEY, JSON.stringify(next));
      } catch {
        // chế độ ẩn danh / bộ nhớ đầy — vẫn giữ trong state
      }
      return next;
    });
  }, []);

  return {
    // input
    name,
    setName,
    maxName: MAX_NAME,
    viMode,
    setViMode,
    frame,
    setFrame,
    frames: FRAMES,
    // output
    results,
    randomResults,
    reroll: () => setRandomSeed((s) => s + 1),
    lengthCheck,
    games,
    // actions
    copy,
    copyInvisibleSpace: () => copy(INVISIBLE_SPACE, "invisible-space"),
    lastCopy,
    clearLastCopy: () => setLastCopy(null),
    favorites,
    isFavorite: (t: string) => favorites.includes(t),
    toggleFavorite,
  };
}
