# Lesson 205 — Authorization roles and object ownership

Execution unverified. Node.js 22+, npm.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`package.json`](package.json) — Configuration / Cấu hình.
- [`server.ts`](server.ts) — Source or reference / Mã hoặc tài liệu.
- [`tests/`](tests/) — Project files / Tệp liên quan.
<!-- sample-project-files:end -->

## English

Run `npm ci` then `npx playwright test`. Expected one pass. No browser required. Isolated loopback server; synthetic credentials only.
Exercise: Add a check that demo-other can access /private but not /owned/1. This synthetic owner/non-owner policy is not a full RBAC implementation.
Troubleshooting: check Node and loopback permissions.

## Tiếng Việt

Chạy `npm ci` rồi `npx playwright test`. Mong đợi một test thành công. Không cần trình duyệt. Chỉ dùng thông tin giả lập.
Bài tập: Thêm kiểm tra demo-other truy cập /private nhưng không truy cập /owned/1. Chính sách chủ sở hữu giả lập không phải RBAC đầy đủ.
Khắc phục: kiểm tra Node và quyền loopback.
