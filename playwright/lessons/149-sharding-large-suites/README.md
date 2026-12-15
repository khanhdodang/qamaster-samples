# Lesson 149 — Sharding large suites

Execution unverified.

## English
Node.js 22+, npm. Run from this directory: `npm ci`, `npx playwright install chromium`, `npx playwright test`.
Expected four passes in full run. Run npx playwright test --shard=1/2 --reporter=list and then --shard=2/2 --reporter=list; each selects two tests. For report merging run each shard with --reporter=blob and distinct PLAYWRIGHT_BLOB_OUTPUT_DIR values, collect ZIPs into one directory, then npx playwright merge-reports --reporter=html ./collected. Exercise: add two cases and expect three per shard.
Troubleshooting: install browser system dependencies if missing; inspect assertion output. Synthetic local targets only.

## Tiếng Việt
Node.js 22+, npm. Chạy các lệnh trên trong thư mục này.
Mong đợi bốn test thành công. Chạy --shard=1/2 --reporter=list rồi --shard=2/2 --reporter=list; mỗi shard chọn hai test. Để gộp báo cáo, dùng --reporter=blob và PLAYWRIGHT_BLOB_OUTPUT_DIR riêng, gom ZIP vào collected rồi chạy npx playwright merge-reports --reporter=html ./collected. Bài tập: thêm hai case, mong đợi ba test mỗi shard.
Khắc phục: cài thư viện hệ thống nếu thiếu; xem kết quả assertion. Chỉ dùng trang giả lập cục bộ.
