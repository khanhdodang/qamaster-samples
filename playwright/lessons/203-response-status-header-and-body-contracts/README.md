# Lesson 203 — Response status header and body contracts

Execution unverified. Node.js 22+, npm.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`package.json`](package.json) — Configuration / Cấu hình.
- [`server.ts`](server.ts) — Source or reference / Mã hoặc tài liệu.
- [`tests/`](tests/) — Project files / Tệp liên quan.
<!-- sample-project-files:end -->

## English

Run `npm ci` then `npx playwright test`. Expected one pass. No browser required. Isolated loopback server.
Exercise: Request a missing product and assert 404 and error body.
Troubleshooting: check Node and loopback permissions.

## Tiếng Việt

Chạy `npm ci` rồi `npx playwright test`. Mong đợi một test thành công. Không cần trình duyệt.
Bài tập: Yêu cầu sản phẩm không tồn tại và kiểm tra 404 cùng nội dung lỗi.
Khắc phục: kiểm tra Node và quyền loopback.
