# Lesson 226 — Webhooks signature and replay protection

Execution unverified. Node.js 22+, npm. Run npm ci, then npx playwright test. Expected one pass. Local synthetic service only.

## English
Exercise: alter the signed body and expect 401. Replay detection is in-memory only; production needs durable deduplication and freshness checks.
Troubleshooting: check Node and loopback permissions.

## Tiếng Việt
Bài tập: sửa body đã ký và mong đợi 401. Chống replay chỉ trong bộ nhớ; production cần lưu bền vững và kiểm tra thời gian.
Chạy các lệnh trên. Kiểm tra Node và quyền loopback nếu lỗi.
