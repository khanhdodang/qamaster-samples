# Lesson 199 — POST tests: creation and duplicate behavior

Execution unverified. Node.js 22+, npm.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`package.json`](package.json) — Configuration / Cấu hình.
- [`server.ts`](server.ts) — Source or reference / Mã hoặc tài liệu.
- [`tests/`](tests/) — Project files / Tệp liên quan.
<!-- sample-project-files:end -->

## English

Run `npm ci` then `npx playwright test`. Expected one pass. No browser required. Isolated loopback server.
Exercise: Use a new ID for the second POST; expect 201 and total 4.
Troubleshooting: check Node and loopback permissions.

## Tiếng Việt

Chạy `npm ci` rồi `npx playwright test`. Mong đợi một test thành công. Không cần trình duyệt.
Bài tập: Dùng ID mới cho POST thứ hai; mong đợi 201 và total 4.
Khắc phục: kiểm tra Node và quyền loopback.
