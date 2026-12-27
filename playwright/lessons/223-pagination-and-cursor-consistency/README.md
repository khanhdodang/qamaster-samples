# Lesson 223 — Pagination and cursor consistency

Execution unverified. Node.js 22+, npm. Run `npm ci` then `npx playwright test`. Expected one pass; no browser required.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`package.json`](package.json) — Configuration / Cấu hình.
- [`server.ts`](server.ts) — Source or reference / Mã hoặc tài liệu.
- [`tests/`](tests/) — Project files / Tệp liên quan.
<!-- sample-project-files:end -->

## English

Exercise: request an unknown cursor and expect 400. Static dataset only; concurrent mutations require a separate consistency contract.
Troubleshooting: check Node and loopback permissions.

## Tiếng Việt

Bài tập: dùng cursor không tồn tại và mong đợi 400. Dữ liệu tĩnh; thay đổi đồng thời cần hợp đồng riêng.
Chạy các lệnh trên; mong đợi một test thành công. Kiểm tra Node và quyền loopback.
