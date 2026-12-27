# Database query plan investigation / Điều tra kế hoạch truy vấn

Companion to canonical lesson 261. Synthetic local in-memory database only; no external services, credentials or app storage changes. Requires Node.js 24+ with built-in SQLite.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`model.mjs`](model.mjs) — Source or reference / Mã hoặc tài liệu.
- [`model.test.mjs`](model.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

Objective: distinguish a scan from an indexed search without confusing query-plan evidence with measured latency.

1. Run `node model.mjs` and inspect both plans. The expected before plan is SCAN orders; after is SEARCH using orders_customer_status. Both return 17 order IDs.
2. Run `node --test model.test.mjs`. The assertion checks result identity, not only row counts.
3. Exercise: remove status from the index and rerun. Inspect the plan: the engine can still search by customer, but must filter status. Explain the trade-off in index maintenance and selectivity.
4. Worked solution: restore the composite index, verify identical ID lists, and propose measurements with representative query mixes, cold/warm caches, write overhead and repeated observations. An indexed plan alone does not prove an SLO.
   Troubleshooting: verify Node 24, avoid using a database file from a real product, and do not assert timing on arbitrary hardware. EXPLAIN wording may vary by engine version.

## Tiếng Việt

Mục tiêu: phân biệt quét bảng với tìm kiếm qua chỉ mục, không nhầm bằng chứng kế hoạch truy vấn với độ trễ đo được.

1. Chạy `node model.mjs` và xem hai kế hoạch. Trước: SCAN orders; sau: SEARCH dùng orders_customer_status. Cả hai trả 17 ID đơn hàng.
2. Chạy `node --test model.test.mjs`. Assertion kiểm tra danh sách ID giống nhau, không chỉ số lượng.
3. Bài tập: bỏ status khỏi chỉ mục và chạy lại. Engine vẫn có thể tìm theo customer nhưng cần lọc status. Giải thích đánh đổi giữa bảo trì chỉ mục và độ chọn lọc.
4. Lời giải: khôi phục chỉ mục kết hợp, xác minh danh sách ID và đề xuất đo với tập truy vấn đại diện, cache lạnh/ấm, chi phí ghi và nhiều lượt đo. Chỉ mục không tự chứng minh đạt SLO.
   Khắc phục: kiểm tra Node 24, không dùng cơ sở dữ liệu sản phẩm thật, không assert thời gian trên phần cứng tùy ý. Câu chữ EXPLAIN có thể khác giữa phiên bản.
