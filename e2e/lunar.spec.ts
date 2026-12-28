import { expect, test, type Page } from "./test";
import { settle, vnTime, watchErrors } from "./helpers";

/**
 * Công cụ cụm lịch âm, thao tác như người dùng. Giá trị mong đợi là sự thật
 * đã biết (lịch Việt Nam công bố), không lấy từ code của site:
 * - Tết Đinh Mùi 2027 = 06/02/2027; Tết Bính Ngọ 2026 = 17/02/2026
 * - Năm 2025 (Ất Tỵ) nhuận tháng 6: 1/6 âm = 25/06/2025, 1/6 nhuận = 25/07/2025
 * - 25/12/2026 dương = 17/11 âm Bính Ngọ
 * - Ông Táo (23 tháng Chạp Bính Ngọ) = 30/01/2027
 */

async function open(page: Page, path: string) {
  const res = await page.goto(path);
  expect(res?.status()).toBe(200);
  // Chờ hydrate xong (nút React mới có onClick).
  await settle(page);
}

test.describe("Đổi ngày âm dương", () => {
  test("dương → âm: 06/02/2027 = mùng 1 tháng Giêng Đinh Mùi; 17/02/2026 = 1/1 Bính Ngọ", async ({ page }) => {
    await open(page, "/doi-ngay-am-duong");
    await page.getByRole("button", { name: "Dương → Âm" }).click();
    const result = page.locator('section[aria-labelledby="doi-ngay-result"]');

    for (const [iso, solar, lunar, year] of [
      ["2027-02-06", "06/02/2027", "Ngày 1 tháng 1 năm 2027 âm lịch", "Đinh Mùi"],
      ["2026-02-17", "17/02/2026", "Ngày 1 tháng 1 năm 2026 âm lịch", "Bính Ngọ"],
    ] as const) {
      await page.locator("#solar-date").fill(iso);
      await page.getByRole("button", { name: "Đổi ngày", exact: true }).click();
      await expect(result.locator("h3")).toContainText(solar);
      await expect(result).toContainText(lunar);
      await expect(result).toContainText(`năm ${year}`);
      // Mùng 1 Tết được đánh dấu là ngày lễ.
      await expect(result).toContainText(/Tết/);
    }
  });

  test("âm → dương: 1/1/2027 âm = 06/02/2027", async ({ page }) => {
    await open(page, "/doi-ngay-am-duong");
    await page.getByRole("button", { name: "Âm → Dương" }).click();
    await page.locator("#lunar-day").selectOption("1");
    await page.locator("#lunar-month").selectOption("1");
    await page.locator("#lunar-year").fill("2027");
    await page.getByRole("button", { name: "Đổi ngày", exact: true }).click();
    const result = page.locator('section[aria-labelledby="doi-ngay-result"]');
    await expect(result.locator("h3")).toContainText("06/02/2027");
    await expect(result).toContainText("Ngày 1 tháng 1 năm 2027 âm lịch");
  });

  test("tháng nhuận: 2025 nhuận tháng 6 — 1/6 = 25/06, 1/6 nhuận = 25/07; 5 nhuận báo lỗi", async ({ page }) => {
    await open(page, "/doi-ngay-am-duong");
    await page.getByRole("button", { name: "Âm → Dương" }).click();
    await page.locator("#lunar-year").fill("2025");
    await expect(page.getByText("Năm 2025 nhuận tháng 6.")).toBeVisible();
    await page.locator("#lunar-day").selectOption("1");
    await page.locator("#lunar-month").selectOption("6");
    const leap = page.getByRole("checkbox", { name: "Tháng nhuận" });
    const result = page.locator('section[aria-labelledby="doi-ngay-result"]');
    const convert = page.getByRole("button", { name: "Đổi ngày", exact: true });

    await leap.uncheck();
    await convert.click();
    await expect(result.locator("h3")).toContainText("25/06/2025");

    await leap.check();
    await convert.click();
    await expect(result.locator("h3")).toContainText("25/07/2025");
    await expect(result).toContainText("Ngày 1 tháng 6 nhuận năm 2025 âm lịch");

    await page.locator("#lunar-month").selectOption("5");
    await convert.click();
    await expect(page.getByText("Năm 2025 nhuận tháng 6, nên tháng 5 nhuận không tồn tại.")).toBeVisible();
  });
});

test("Tra cứu Can Chi năm: 2026 Bính Ngọ, 1990 Canh Ngọ, 2000 Canh Thìn", async ({ page }) => {
  await open(page, "/tra-cuu-can-chi");
  const input = page.locator("#birth-year");
  for (const [year, label] of [
    ["2026", "Bính Ngọ"],
    ["1990", "Canh Ngọ"],
    ["2000", "Canh Thìn"],
  ] as const) {
    await input.fill(year);
    await expect(page.getByText(`Năm ${year} ${label}`, { exact: false })).toBeVisible();
  }
});

test("Tính tuổi: sinh 01/01/2000, hôm nay 20/12/2026 → 26 tuổi, tuổi mụ 28, Kỷ Mão", async ({ page }) => {
  // 01/01/2000 còn thuộc năm âm Kỷ Mão 1999 (Tết Canh Thìn = 05/02/2000).
  await page.clock.setFixedTime(vnTime("2026-12-20T09:00:00"));
  await open(page, "/tinh-tuoi");
  await page.locator("#birth-date").fill("2000-01-01");
  await page.getByRole("button", { name: "Tính tuổi" }).click();
  const result = page.locator('section[aria-labelledby="age-result"]');
  await expect(result).toContainText("26 tuổi");
  await expect(result).toContainText("26 năm 11 tháng 19 ngày");
  await expect(result).toContainText("28 tuổi");
  await expect(result).toContainText("Kỷ Mão");
  await expect(result).toContainText("Sinh nhật dương lịch01/01/2027 · còn 12 ngày");
});

test("Tính số ngày: 01/01/2026 → 01/01/2027 = 365 ngày", async ({ page }) => {
  await open(page, "/tinh-so-ngay");
  await page.locator("#from-date").fill("2026-01-01");
  await page.locator("#to-date").fill("2027-01-01");
  const big = page.locator('[aria-live="polite"]').filter({ hasText: "Mốc bắt đầu" });
  await expect(big.locator("span.font-serif")).toHaveText("365");
  await expect(big).toContainText("52 tuần 1 ngày");
  await page.getByRole("checkbox", { name: "Tính cả hai đầu mốc" }).check();
  await expect(big.locator("span.font-serif")).toHaveText("366");
});

test("Đếm ngày kỷ niệm: từ 01/01/2026, hôm nay 20/12/2026 → đã qua 353 ngày", async ({ page }) => {
  await page.clock.setFixedTime(vnTime("2026-12-20T09:00:00"));
  await open(page, "/dem-ngay-ky-niem");
  await page.locator("#anniversary-date").fill("2026-01-01");
  await page.getByRole("button", { name: "Đếm ngày" }).click();
  const result = page.locator('section[aria-labelledby="anniversary-result"]');
  await expect(result).toContainText("Đã qua353 ngày");
  await expect(result).toContainText("354 ngày"); // tính cả ngày đầu
  await expect(result).toContainText("0 năm 11 tháng 19 ngày");
  await expect(result).toContainText("01/01/2027");
  await expect(result).toContainText("Còn 12 ngày");
});

test("Đếm ngược Tết lúc 07:00 20/12/2026 → Tết Đinh Mùi 06/02/2027, còn 48 ngày, Ông Táo 30/01/2027", async ({ page }) => {
  await page.clock.setFixedTime(vnTime("2026-12-20T07:00:00"));
  await open(page, "/dem-nguoc-tet");
  await expect(page.getByText("Còn 48 ngày nữa đến Tết 2027 (Đinh Mùi), mùng 1 Tết rơi vào 06/02/2027 dương lịch.")).toBeVisible();
  const milestones = page.locator('section[aria-labelledby="tet-milestones"]');
  await expect(milestones.getByRole("listitem").filter({ hasText: "Ông Táo" })).toContainText("30/01/2027");
  await expect(milestones.getByRole("listitem").filter({ hasText: "Mùng 1 Tết 2027" })).toContainText("06/02/2027");
  await expect(page.locator('section[aria-labelledby="tet-years"] tbody tr').first()).toContainText("2027Đinh Mùi06/02/2027");
});

test("Đồng hồ đếm ngược theo giờ máy khách, không giữ số giờ/phút của bản render server", async ({ page }) => {
  // Lỗi thật (sửa 20/12, cần deploy): trước đây ngày/giờ/phút giữ nguyên giá trị
  // lúc server render (ISR cache tới 6 h) cho tới khi đơn vị đó đổi.
  // install (không phải setFixedTime) để timer của trang chạy; bắt đầu 06:59:30
  // để trong 30 s đầu vẫn còn đúng 47 ngày 17 giờ 0 phút.
  await page.clock.install({ time: vnTime("2026-12-20T06:59:30") });
  await open(page, "/dem-nguoc-tet");
  await expect(page.getByRole("timer")).toHaveAttribute("aria-label", "Còn 47 ngày 17 giờ 0 phút đến Tết");
  await expect(page.getByRole("timer")).toContainText(/47\s*ngày\s*17\s*giờ\s*0\s*phút/i);
});

test.describe("'Hôm nay' theo đồng hồ máy khách (trang ISR có thể cũ)", () => {
  test.beforeEach(async ({ page }) => {
    await page.clock.setFixedTime(vnTime("2026-12-25T08:00:00"));
  });

  test("trang chủ: 25/12/2026 = 17/11 âm", async ({ page }) => {
    const log = watchErrors(page);
    await open(page, "/");
    await expect(page.getByText("Thứ sáu, ngày 25 tháng 12 năm 2026").first()).toBeVisible();
    await expect(page.getByText(/Ngày 17\s*· tháng 11 âm lịch/).first()).toBeVisible();
    await expect(page.getByText("Lịch tháng 12/2026")).toBeVisible();
    expect(log.site).toEqual([]);
  });

  test("/lich-am/ngay-mai: hôm nay 25/12/2026 → ngày mai 26/12/2026 = 18/11 âm", async ({ page, request }) => {
    // Code mới lên GitHub trước khi deploy (e2e-prod 07:00 chạy code main) → chưa có trang thì bỏ qua.
    test.skip((await request.get("/lich-am/ngay-mai")).status() === 404, "trang ngày mai chưa deploy");
    const log = watchErrors(page);
    await open(page, "/lich-am/ngay-mai");
    await expect(page.getByText(/Ngày mai: Thứ bảy, 26\/12\/2026 dương lịch là ngày 18 tháng 11 năm Bính Ngọ/)).toBeVisible();
    await expect(page.getByText("Thứ bảy, 26/12/2026").first()).toBeVisible();
    expect(log.site).toEqual([]);
  });

  test("/lich-am: ô hôm nay + chi tiết = 25/12/2026, 17/11 âm", async ({ page }) => {
    const log = watchErrors(page);
    await open(page, "/lich-am");
    await expect(page.getByRole("heading", { name: "Tháng 12 năm 2026" })).toBeVisible();
    const todayCell = page.getByRole("button", { name: /hôm nay/ });
    await expect(todayCell).toHaveCount(1);
    await expect(todayCell).toHaveAttribute("title", /^25\/12\/2026 · âm 17\/11/);
    await expect(todayCell).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByRole("heading", { level: 3, name: /25\/12\/2026/ })).toBeVisible();
    await expect(page.getByText("Ngày 17 tháng 11 năm 2026 âm lịch").first()).toBeVisible();
    expect(log.site).toEqual([]);
  });
});

test("Ngày tốt: danh sách không rỗng, mọi ngày đều là hoàng đạo", async ({ page }) => {
  await open(page, "/ngay-tot");
  const items = page.locator('[aria-live="polite"] > ul > li');
  await expect(items.first()).toBeVisible();
  const count = await items.count();
  expect(count).toBeGreaterThan(0);
  await expect(page.getByText(new RegExp(`^${count} ngày tốt cho`))).toBeVisible();

  // Mỗi ngày trong danh sách mở trên lịch tháng phải có thần hoàng đạo.
  const dates = (await items.locator("p.font-bold").allTextContents()).map((t) => t.split(", ")[1]!.trim());
  expect(dates.length).toBe(count);
  await open(page, "/doi-ngay-am-duong");
  await page.getByRole("button", { name: "Dương → Âm" }).click();
  const result = page.locator('section[aria-labelledby="doi-ngay-result"]');
  for (const date of dates.slice(0, 6)) {
    const [d, m, y] = date.split("/");
    await page.locator("#solar-date").fill(`${y}-${m}-${d}`);
    await page.getByRole("button", { name: "Đổi ngày", exact: true }).click();
    await expect(result.locator("h3")).toContainText(date);
    const row = result.locator("dl > div").filter({ hasText: "Hoàng đạo / hắc đạo" });
    await expect(row.locator("dd"), date).toContainText("hoàng đạo");
    await expect(row.locator("dd"), date).not.toContainText("hắc đạo");
  }
});

test("Lịch tháng: chạm ô ngày mở chi tiết (Can Chi + giờ hoàng đạo), nút tháng trước/sau", async ({ page }) => {
  await page.clock.setFixedTime(vnTime("2026-12-20T09:00:00"));
  await open(page, "/lich-am");
  const heading = page.getByRole("heading", { name: /^Tháng \d+ năm \d+$/ });
  await expect(heading).toHaveText("Tháng 12 năm 2026");

  // 06/02/2027 = Tết Đinh Mùi, ngày Ất Mùi... chỉ kiểm cấu trúc + ngày âm đúng.
  await page.getByRole("button", { name: "Tháng sau" }).click();
  await expect(heading).toHaveText("Tháng 1 năm 2027");
  await page.getByRole("button", { name: "Tháng sau" }).click();
  await expect(heading).toHaveText("Tháng 2 năm 2027");
  const tet = page.locator('button[title^="06/02/2027 · âm 1/1"]');
  await tet.click();
  await expect(tet).toHaveAttribute("aria-pressed", "true");
  const card = page.getByRole("heading", { level: 3, name: /06\/02\/2027/ }).locator("xpath=ancestor::*[contains(@class,'double-frame')][1]");
  await expect(card).toContainText("Ngày 1 tháng 1 năm 2027 âm lịch");
  await expect(card.locator("dl > div").filter({ hasText: "Can Chi năm" }).locator("dd")).toHaveText("Đinh Mùi");
  await expect(card.locator("dl > div").filter({ hasText: "Can Chi ngày" }).locator("dd")).not.toBeEmpty();
  const hours = card.locator("h4", { hasText: "Giờ hoàng đạo" }).locator("xpath=following-sibling::p");
  // 6 giờ hoàng đạo mỗi ngày.
  expect((await hours.textContent())?.split(" · ").length).toBe(6);

  await page.getByRole("button", { name: "Tháng trước" }).click();
  await expect(heading).toHaveText("Tháng 1 năm 2027");
  await page.getByRole("button", { name: "Hôm nay", exact: true }).click();
  await expect(heading).toHaveText("Tháng 12 năm 2026");
});

test("Liên hệ: gửi form mở mailto đúng địa chỉ, tiêu đề, nội dung", async ({ page }) => {
  await open(page, "/lien-he");
  await page.locator("#contact-name").fill("Nguyễn Văn A");
  await page.locator("#contact-email").fill("a@example.com");
  await page.locator("#contact-subject").fill("Góp ý lịch");
  await page.locator("#contact-message").fill("Lịch âm rất tiện, cảm ơn.");

  const mailto = page.waitForRequest((r) => r.url().startsWith("mailto:"));
  await page.getByRole("button", { name: "Gửi qua email" }).click();
  const url = new URL((await mailto).url());
  expect(url.protocol).toBe("mailto:");
  expect(decodeURIComponent(url.pathname)).toBe("lienhe@tienichmoingay.com");
  expect(url.searchParams.get("subject")).toBe("Góp ý lịch");
  expect(url.searchParams.get("body")).toBe("Lịch âm rất tiện, cảm ơn.\n\n— Nguyễn Văn A (a@example.com)");
});

test("Liên hệ: thiếu thông tin → báo lỗi, không mở mailto", async ({ page }) => {
  await open(page, "/lien-he");
  let opened = false;
  page.on("request", (r) => {
    if (r.url().startsWith("mailto:")) opened = true;
  });
  await page.getByRole("button", { name: "Gửi qua email" }).click();
  await expect(page.locator('[aria-invalid="true"]').first()).toBeVisible();
  await page.waitForTimeout(500);
  expect(opened).toBe(false);
});

test("Trang 1 ngày: 06/02/2027 = mùng 1 Tết Đinh Mùi; ngày sai → 404; năm xa → noindex", async ({ page, request }) => {
  test.skip((await request.get("/lich-am/2027/thang-2/ngay-6")).status() === 404, "trang ngày chưa deploy");
  const log = watchErrors(page);
  await open(page, "/lich-am/2027/thang-2/ngay-6");
  await expect(page.locator("h1")).toHaveText("Lịch Âm Ngày 06/02/2027");
  await expect(page.getByText(/mùng 1 tháng Giêng năm Đinh Mùi/).first()).toBeVisible();
  await expect(page.getByRole("heading", { name: /hợp việc gì/ })).toBeVisible();
  await expect(page.getByText(/Tuổi xung với ngày/)).toBeVisible();
  expect(log.site).toEqual([]);

  expect((await request.get("/lich-am/2027/thang-2/ngay-30")).status()).toBe(404);
  expect((await request.get("/lich-am/2027/thang-2/ngay-06")).status()).toBe(404);
  const far = await request.get("/lich-am/2095/thang-1/ngay-1");
  // Prod: WAF bắt bot lạ xác minh ở trang năm xa (HANDOFF 3o) nên request máy nhận 403 challenge.
  if (far.headers()["cf-mitigated"] === "challenge") expect(far.status()).toBe(403);
  else expect(await far.text()).toMatch(/<meta name="robots" content="noindex, nofollow"/);
});
