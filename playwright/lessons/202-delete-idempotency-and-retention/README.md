# Lesson 202 — DELETE idempotency and retention

Execution unverified. Node.js 22+, npm.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`package.json`](package.json) — Configuration / Cấu hình.
- [`server.ts`](server.ts) — Source or reference / Mã hoặc tài liệu.
- [`tests/`](tests/) — Project files / Tệp liên quan.
<!-- sample-project-files:end -->

## English

Run `npm ci` then `npx playwright test`. Expected one pass. No browser required. Isolated loopback server.
Exercise: Repeat DELETE a third time and assert unchanged absent state. This demo removes an in-memory record; it does not demonstrate physical erasure or retention compliance.
Troubleshooting: check Node and loopback permissions.

## Tiếng Việt

Chạy `npm ci` rồi `npx playwright test`. Mong đợi một test thành công. Không cần trình duyệt.
Bài tập: Lặp DELETE lần ba và kiểm tra trạng thái không tồn tại. Demo xóa bản ghi trong bộ nhớ, không chứng minh xóa vật lý hoặc tuân thủ lưu trữ.
Khắc phục: kiểm tra Node và quyền loopback.
