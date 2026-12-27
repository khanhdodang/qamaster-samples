# Lesson 131 — Retries and flaky test diagnosis

Execution unverified.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`package.json`](package.json) — Configuration / Cấu hình.
- [`playwright.config.ts`](playwright.config.ts) — Configuration / Cấu hình.
- [`tests/`](tests/) — Project files / Tệp liên quan.
<!-- sample-project-files:end -->

## English

Node.js 22+, npm. Run from this directory: `npm ci`, `npx playwright install chromium`, then follow the instructions below and run `npx playwright test`.
Expected: first attempt fails deliberately, retry passes, result is flaky. Inspect retry trace; exercise: replace the conditional expected text with Ready to make both attempts deterministic. Never use retry-dependent assertions in production.
Troubleshooting: install browser system dependencies if missing; inspect test output. Synthetic local targets only.

## Tiếng Việt

Node.js 22+, npm. Chạy các lệnh trên trong thư mục này.
Mong đợi: lần đầu cố ý lỗi, lần thử lại thành công, kết quả flaky. Xem trace; bài tập: thay điều kiện bằng Ready để test ổn định. Không dùng assertion phụ thuộc retry trong production.
Khắc phục: cài thư viện hệ thống nếu thiếu; xem kết quả test. Chỉ dùng trang giả lập cục bộ.
