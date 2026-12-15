# Lesson 221 — Rate limits and retry-after behavior

Execution unverified. Node.js 22+, npm. Run `npm ci` then `npx playwright test`. Expected one pass; no browser required.

## English
One bounded retry after a synthetic zero-second Retry-After. Exercise: change the header to 1 and assert it before waiting. Real clients need capped delays and HTTP-date handling.
Troubleshooting: check Node and loopback permissions.

## Tiếng Việt
Một lần retry giới hạn với Retry-After giả lập bằng 0. Bài tập: đổi header thành 1 và kiểm tra trước khi chờ.
Chạy các lệnh trên; mong đợi một test thành công. Kiểm tra Node và quyền loopback.
