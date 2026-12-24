import { defineCloudflareConfig } from "@opennextjs/cloudflare";
// R2 thay KV (24/12): KV free chỉ 1.000 lượt ghi/ngày chung cả tài khoản;
// R2 free 1 triệu lượt ghi/tháng.
import r2IncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache";
import memoryQueue from "@opennextjs/cloudflare/overrides/queue/memory-queue";

export default defineCloudflareConfig({
  incrementalCache: r2IncrementalCache,
  queue: memoryQueue,
});
