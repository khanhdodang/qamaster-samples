# Lesson 201 — PATCH partial update semantics

Execution unverified. Node.js 22+, npm.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`package.json`](package.json) — Configuration / Cấu hình.
- [`server.ts`](server.ts) — Source or reference / Mã hoặc tài liệu.
- [`tests/`](tests/) — Project files / Tệp liên quan.
<!-- sample-project-files:end -->

## English

Run `npm ci` then `npx playwright test`. Expected one pass. No browser required. Isolated loopback server.
Exercise: Patch name instead of price and assert unchanged price. This demo uses a custom partial-object contract, not JSON Patch.
Troubleshooting: check Node and loopback permissions.

## Tiếng Việt

Chạy `npm ci` rồi `npx playwright test`. Mong đợi một test thành công. Không cần trình duyệt.
Bài tập: Cập nhật name thay vì price và kiểm tra price không đổi. Demo dùng hợp đồng cập nhật một phần riêng, không phải JSON Patch.
Khắc phục: kiểm tra Node và quyền loopback.
