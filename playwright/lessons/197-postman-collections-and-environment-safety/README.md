# Lesson 197 — Postman collections and environment safety

Execution unverified. Node.js 22+, npm.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`collection.json`](collection.json) — Configuration / Cấu hình.
- [`demo-server.cjs`](demo-server.cjs) — Source or reference / Mã hoặc tài liệu.
- [`package.json`](package.json) — Configuration / Cấu hình.
- [`server.ts`](server.ts) — Source or reference / Mã hoặc tài liệu.
- [`tests/`](tests/) — Project files / Tệp liên quan.
<!-- sample-project-files:end -->

## English

Run `npm ci` then `npx playwright test`. Expected one pass. No browser required. Each test owns a loopback server and synthetic data.
Exercise: Use the included collection only with a loopback baseUrl. The automated test demonstrates the environment guard; it does not execute Postman. Exercise: change the expected total to 3 and observe failure.
Troubleshooting: check Node version and loopback socket permissions.

## Tiếng Việt

Chạy `npm ci` rồi `npx playwright test`. Mong đợi một test thành công. Không cần trình duyệt. Server loopback và dữ liệu giả lập riêng cho mỗi test.
Bài tập: Chỉ dùng collection với baseUrl loopback. Test tự động minh họa kiểm tra môi trường, không chạy Postman. Bài tập: đổi total mong đợi thành 3 và xem lỗi.
Khắc phục: kiểm tra Node và quyền socket loopback.

## Postman / Thực hành Postman

Run `node demo-server.cjs`, import `collection.json` in Postman, send List products, expect HTTP 200, stop server with Ctrl+C. Do not change baseUrl to a remote target.
Chạy server, import collection, gửi List products, mong đợi HTTP 200, dừng bằng Ctrl+C. Không đổi baseUrl sang hệ thống từ xa.
