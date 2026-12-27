# Lesson 204 — Authentication token handling

Execution unverified. Node.js 22+, npm.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`package.json`](package.json) — Configuration / Cấu hình.
- [`server.ts`](server.ts) — Source or reference / Mã hoặc tài liệu.
- [`tests/`](tests/) — Project files / Tệp liên quan.
<!-- sample-project-files:end -->

## English

Run `npm ci` then `npx playwright test`. Expected one pass. No browser required. Isolated loopback server; synthetic credentials only.
Exercise: Use demo-other and expect 200 for this authenticated endpoint. Tokens are synthetic constants, not JWTs; do not log real tokens.
Troubleshooting: check Node and loopback permissions.

## Tiếng Việt

Chạy `npm ci` rồi `npx playwright test`. Mong đợi một test thành công. Không cần trình duyệt. Chỉ dùng thông tin giả lập.
Bài tập: Dùng demo-other và mong đợi 200. Token là hằng giả lập, không phải JWT; không ghi log token thật.
Khắc phục: kiểm tra Node và quyền loopback.
