# Lesson 136 — Timeout budgets

Execution unverified.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`package.json`](package.json) — Configuration / Cấu hình.
- [`playwright.config.ts`](playwright.config.ts) — Configuration / Cấu hình.
- [`tests/`](tests/) — Project files / Tệp liên quan.
<!-- sample-project-files:end -->

## English

Node.js 22+, npm. Run from this directory: `npm ci`, `npx playwright install chromium`, `npx playwright test`.
Expected one pass. Test, assertion and action timeouts have different scopes. Exercise: keep the button disabled and observe the bounded assertion failure; restore the timer. Avoid fixed sleeps in tests.
Troubleshooting: install browser system dependencies if missing; inspect assertion output. Synthetic local targets only.

## Tiếng Việt

Node.js 22+, npm. Chạy các lệnh trên trong thư mục này.
Mong đợi một test thành công. Timeout của test, assertion và thao tác có phạm vi khác nhau. Bài tập: giữ nút bị vô hiệu hóa để xem lỗi assertion, sau đó khôi phục timer. Không dùng sleep cố định.
Khắc phục: cài thư viện hệ thống nếu thiếu; xem kết quả assertion. Chỉ dùng trang giả lập cục bộ.
