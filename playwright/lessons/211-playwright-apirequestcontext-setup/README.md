# Lesson 211 — Playwright APIRequestContext setup

Execution unverified. Node.js 22+, npm. Run `npm ci` and `npx playwright test`. Synthetic local loopback server; no browser or external credentials required.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`package.json`](package.json) — Configuration / Cấu hình.
- [`server.ts`](server.ts) — Source or reference / Mã hoặc tài liệu.
- [`tests/`](tests/) — Project files / Tệp liên quan.
<!-- sample-project-files:end -->

## English

Create a context with baseURL and default headers, then dispose it.
Troubleshooting: ensure Node.js 22+ and loopback socket access.

## Tiếng Việt

Tạo context với baseURL và header mặc định, sau đó dispose.
Khắc phục: kiểm tra Node.js 22+ và quyền socket loopback.
