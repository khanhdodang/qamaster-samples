# Lesson 220 — API security: injection and mass assignment

Execution unverified. Node.js 22.13+, npm. Run `npm ci` then `npx playwright test`. Expected one pass; no browser required.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`package.json`](package.json) — Configuration / Cấu hình.
- [`tests/`](tests/) — Project files / Tệp liên quan.
<!-- sample-project-files:end -->

## English

Defensive local API: parameterized queries and explicit field allowlist. Exercise: submit an unexpected description field and expect 400. Not a comprehensive security audit.
Troubleshooting: check Node version and loopback permissions.

## Tiếng Việt

API phòng thủ cục bộ: truy vấn tham số hóa và danh sách trường cho phép. Bài tập: gửi description không hợp lệ và mong đợi 400. Không phải kiểm toán bảo mật đầy đủ.
Chạy các lệnh trên. Mong đợi một test thành công. Kiểm tra Node và quyền loopback nếu lỗi.
