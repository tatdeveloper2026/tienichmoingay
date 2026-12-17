import type { GameLimit } from "./types";

/**
 * Giới hạn tên trong game. Chưa số nào được thử trong game thật (verified: false).
 * 12/12/2026: Free Fire + Liên Quân = 12 theo nhiều blog VN (không có nguồn Garena);
 * PUBG Mobile = 14 KHÔNG tìm được nguồn → không gắn vào trang nào cho tới khi thử thật.
 */
export const GAMES: Record<GameLimit["id"], GameLimit> = {
  "free-fire": { id: "free-fire", name: "Free Fire", maxChars: 12, verified: false },
  "lien-quan": { id: "lien-quan", name: "Liên Quân", maxChars: 12, verified: false },
  pubg: { id: "pubg", name: "PUBG Mobile", maxChars: 14, verified: false },
};
