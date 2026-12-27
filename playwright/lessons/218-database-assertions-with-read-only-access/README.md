# Lesson 218 — Database assertions with read-only access

Execution unverified. Node.js 22.13+, npm. Run `npm ci` then `npx playwright test`. Expected one pass; no browser required.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`package.json`](package.json) — Configuration / Cấu hình.
- [`tests/`](tests/) — Project files / Tệp liên quan.
<!-- sample-project-files:end -->

## English

Use Node 22.13+ for built-in SQLite. Add a missing-ID query and expect undefined. Only the fixture setup writes; the assertion connection is read-only.
Troubleshooting: check Node version and temporary directory permissions.

## Tiếng Việt

Dùng Node 22.13+ với SQLite tích hợp. Truy vấn ID không tồn tại và mong đợi undefined. Chỉ fixture ghi dữ liệu; kết nối assertion chỉ đọc.
Chạy các lệnh trên. Mong đợi một test thành công. Kiểm tra phiên bản Node và quyền thư mục tạm nếu lỗi.
