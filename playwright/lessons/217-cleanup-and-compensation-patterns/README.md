# Lesson 217 — Cleanup and compensation patterns

Execution unverified. Node.js 22.13+, npm. Run `npm ci` then `npx playwright test`. Expected one pass; no browser required.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`package.json`](package.json) — Configuration / Cấu hình.
- [`tests/`](tests/) — Project files / Tệp liên quan.
<!-- sample-project-files:end -->

## English

Add a collision case and confirm pre-existing records survive. In-memory compensation is not a distributed transaction.
Troubleshooting: check Node version and temporary directory permissions.

## Tiếng Việt

Thêm trường hợp trùng ID và kiểm tra bản ghi có sẵn được giữ lại. Bù trừ trong bộ nhớ không phải giao dịch phân tán.
Chạy các lệnh trên. Mong đợi một test thành công. Kiểm tra phiên bản Node và quyền thư mục tạm nếu lỗi.
