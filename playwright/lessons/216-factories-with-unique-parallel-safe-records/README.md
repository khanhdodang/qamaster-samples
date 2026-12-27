# Lesson 216 — Factories with unique parallel-safe records

Execution unverified. Node.js 22.13+, npm. Run `npm ci` then `npx playwright test`. Expected one pass; no browser required.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`package.json`](package.json) — Configuration / Cấu hình.
- [`tests/`](tests/) — Project files / Tệp liên quan.
<!-- sample-project-files:end -->

## English

Increase the number of records and verify uniqueness. UUIDs avoid shared counters; a real database still needs a unique constraint.
Troubleshooting: check Node version and temporary directory permissions.

## Tiếng Việt

Tăng số bản ghi và kiểm tra tính duy nhất. Cơ sở dữ liệu thật vẫn cần unique constraint.
Chạy các lệnh trên. Mong đợi một test thành công. Kiểm tra phiên bản Node và quyền thư mục tạm nếu lỗi.
