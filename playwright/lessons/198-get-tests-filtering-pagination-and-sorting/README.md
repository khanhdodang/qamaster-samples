# Lesson 198 — GET tests: filtering pagination and sorting

Execution unverified. Node.js 22+, npm.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`package.json`](package.json) — Configuration / Cấu hình.
- [`server.ts`](server.ts) — Source or reference / Mã hoặc tài liệu.
- [`tests/`](tests/) — Project files / Tệp liên quan.
<!-- sample-project-files:end -->

## English

Run `npm ci` then `npx playwright test`. Expected one pass. No browser required. Each test owns a loopback server and synthetic data.
Exercise: Set offset to 1 and expect Apple instead of Banana.
Troubleshooting: check Node version and loopback socket permissions.

## Tiếng Việt

Chạy `npm ci` rồi `npx playwright test`. Mong đợi một test thành công. Không cần trình duyệt. Server loopback và dữ liệu giả lập riêng cho mỗi test.
Bài tập: Đặt offset thành 1 và mong đợi Apple thay vì Banana.
Khắc phục: kiểm tra Node và quyền socket loopback.
