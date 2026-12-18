"use client";

/**
 * Toàn bộ state + logic của công cụ kí tự đặc biệt, KHÔNG có giao diện.
 * Chạy hoàn toàn trên trình duyệt: chữ khách gõ không gửi đi đâu.
 */
import { useCallback, useMemo, useState, useSyncExternalStore } from "react";
import type { GameLimit, ViMode } from "@/lib/ki-tu/types";
import { GAMES } from "@/lib/ki-tu/games";
import { FRAMES, INVISIBLE_SPACE, charCount, renderAll, renderRandom } from "@/lib/fancy";
import { copyAndAnnounce } from "./CopyToast";

/** Phần cấu hình trang cần cho công cụ (không gửi cả mẫu/FAQ xuống client). */
export interface FancyToolConfig {
  slug: string;
  defaultName: string;
  defaultViMode: ViMode;
  featuredStyles: string[];
  defaultFrame: number;
  games: GameLimit["id"][];
}

const FAV_KEY = "tinm_kitu_favs";
const FAV_EVENT = "tinm-kitu-favs";
const MAX_NAME = 24;

// Tên yêu thích: localStorage trên máy khách, đọc qua useSyncExternalStore
// (SSR luôn trả "[]" → không lệch hydrate).
function subscribeFavs(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(FAV_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(FAV_EVENT, onChange);
  };
}
function readFavsRaw(): string {
  try {
    return localStorage.getItem(FAV_KEY) ?? "[]";
  } catch {
    return "[]";
  }
}
function parseFavs(raw: string): string[] {
  try {
    const v: unknown = JSON.parse(raw);
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

export function useFancyTool(config: FancyToolConfig) {
  const [name, setNameRaw] = useState(config.defaultName.slice(0, MAX_NAME));
  const [viMode, setViMode] = useState<ViMode>(config.defaultViMode);
  const [frame, setFrame] = useState(config.defaultFrame);
  const [randomSeed, setRandomSeed] = useState(0);

  const favsRaw = useSyncExternalStore(subscribeFavs, readFavsRaw, () => "[]");
  const favorites = useMemo(() => parseFavs(favsRaw), [favsRaw]);

  const setName = useCallback((v: string) => setNameRaw(Array.from(v).slice(0, MAX_NAME).join("")), []);
  const effectiveName = name.trim() || "Tên bạn";

  const results = useMemo(
    () => renderAll(effectiveName, config.featuredStyles, { viMode, frame }),
    [effectiveName, config.featuredStyles, viMode, frame],
  );

  // Math.random chỉ chạy sau khi khách bấm (seed > 0) → không lệch hydrate.
  const randomResults = useMemo(
    () => (randomSeed === 0 ? [] : renderRandom(effectiveName, 10, viMode)),
    [randomSeed, effectiveName, viMode],
  );

  const games = useMemo(() => config.games.map((id) => GAMES[id]), [config.games]);

  /** Độ dài so với giới hạn từng game, cho 1 chuỗi bất kỳ. */
  const lengthCheck = useCallback(
    (text: string) => {
      const n = charCount(text);
      return games.map((g) => ({ game: g, count: n, over: n > g.maxChars }));
    },
    [games],
  );

  const copy = useCallback((text: string) => copyAndAnnounce(text), []);

  const toggleFavorite = useCallback(
    (text: string) => {
      const next = favorites.includes(text)
        ? favorites.filter((t) => t !== text)
        : [text, ...favorites].slice(0, 100);
      try {
        localStorage.setItem(FAV_KEY, JSON.stringify(next));
        window.dispatchEvent(new Event(FAV_EVENT));
      } catch {
        // chế độ ẩn danh / bộ nhớ đầy — bỏ qua
      }
    },
    [favorites],
  );

  return {
    name,
    setName,
    maxName: MAX_NAME,
    viMode,
    setViMode,
    frame,
    setFrame,
    frames: FRAMES,
    results,
    randomResults,
    reroll: () => setRandomSeed((s) => s + 1),
    lengthCheck,
    games,
    copy,
    copyInvisibleSpace: () => copy(INVISIBLE_SPACE),
    favorites,
    isFavorite: (t: string) => favorites.includes(t),
    toggleFavorite,
  };
}
