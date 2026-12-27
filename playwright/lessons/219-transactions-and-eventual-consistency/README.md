# Lesson 219 — Transactions and eventual consistency

Execution unverified. Node.js 22.13+, npm. Run `npm ci` then `npx playwright test`. Expected one pass; no browser required.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`package.json`](package.json) — Configuration / Cấu hình.
- [`tests/`](tests/) — Project files / Tệp liên quan.
<!-- sample-project-files:end -->

## English

SQLite transaction rollback and commit are real; the asynchronous projection is simulated. Exercise: change projection delay within the polling budget.
Troubleshooting: check Node version and loopback permissions.

## Tiếng Việt

Rollback và commit SQLite là thật; projection bất đồng bộ là giả lập. Bài tập: đổi độ trễ trong giới hạn polling.
Chạy các lệnh trên. Mong đợi một test thành công. Kiểm tra Node và quyền loopback nếu lỗi.
