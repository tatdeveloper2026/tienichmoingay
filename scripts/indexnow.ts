// Gửi toàn bộ URL trong sitemap prod tới IndexNow (Bing, Yandex, Seznam, Naver…).
// Chạy sau mỗi lần deploy có trang mới/đổi nội dung: `bun run indexnow`.
// Google KHÔNG dùng IndexNow → vẫn gửi sitemap trong Search Console.
const HOST = "tienichmoingay.com";
export const INDEXNOW_KEY = "20845b3e08e3d1b24236d66f4545881a"; // file public/<key>.txt phải trùng
const sitemap = await (await fetch(`https://${HOST}/sitemap.xml`)).text();
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]!);
if (!urlList.length) throw new Error("sitemap rỗng");
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: INDEXNOW_KEY, keyLocation: `https://${HOST}/${INDEXNOW_KEY}.txt`, urlList }),
});
console.log(`IndexNow: ${urlList.length} URL → HTTP ${res.status}`, (await res.text()).slice(0, 200));
if (res.status >= 300) process.exit(1);
