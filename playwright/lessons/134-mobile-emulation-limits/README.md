# Lesson 134 — Mobile emulation limits

Execution unverified.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`package.json`](package.json) — Configuration / Cấu hình.
- [`playwright.config.ts`](playwright.config.ts) — Configuration / Cấu hình.
- [`tests/`](tests/) — Project files / Tệp liên quan.
<!-- sample-project-files:end -->

## English

Node.js 22+, npm. Run from this directory: `npm ci`, `npx playwright install chromium`, `npx playwright test`.
Expected one pass with emulated viewport and touch. Exercise: set viewport width to 800 and change expected display to flex. Emulation does not validate physical hardware, native gestures, real device performance or mobile OS behavior.
Troubleshooting: install browser system dependencies if missing; inspect test output. Synthetic local targets only.

## Tiếng Việt

Node.js 22+, npm. Chạy các lệnh trên trong thư mục này.
Mong đợi một test thành công với viewport và touch giả lập. Bài tập: đặt chiều rộng 800 và đổi display mong đợi thành flex. Giả lập không xác minh phần cứng, cử chỉ native, hiệu năng hoặc hệ điều hành thiết bị thật.
Khắc phục: cài thư viện hệ thống nếu thiếu; xem kết quả test. Chỉ dùng trang giả lập cục bộ.
