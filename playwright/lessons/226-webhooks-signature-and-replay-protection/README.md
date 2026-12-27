# Lesson 226 — Webhooks signature and replay protection

Execution unverified. Node.js 22+, npm. Run npm ci, then npx playwright test. Expected one pass. Local synthetic service only.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`package.json`](package.json) — Configuration / Cấu hình.
- [`server.ts`](server.ts) — Source or reference / Mã hoặc tài liệu.
- [`tests/`](tests/) — Project files / Tệp liên quan.
<!-- sample-project-files:end -->

## English

Exercise: alter the signed body and expect 401. Replay detection is in-memory only; production needs durable deduplication and freshness checks.
Troubleshooting: check Node and loopback permissions.

## Tiếng Việt

Bài tập: sửa body đã ký và mong đợi 401. Chống replay chỉ trong bộ nhớ; production cần lưu bền vững và kiểm tra thời gian.
Chạy các lệnh trên. Kiểm tra Node và quyền loopback nếu lỗi.
