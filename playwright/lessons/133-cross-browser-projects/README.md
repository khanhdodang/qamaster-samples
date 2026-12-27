# Lesson 133 — Cross-browser projects

Execution unverified.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`package.json`](package.json) — Configuration / Cấu hình.
- [`playwright.config.ts`](playwright.config.ts) — Configuration / Cấu hình.
- [`tests/`](tests/) — Project files / Tệp liên quan.
<!-- sample-project-files:end -->

## English

Node.js 22+, npm. Run from this directory: `npm ci`, `npx playwright install chromium`, then follow the instructions below and run `npx playwright test`.
Install all three browsers with npx playwright install chromium firefox webkit. Expected three passes. Exercise: run --project=firefox to select one project; expect one pass. WebKit is not proof of Safari device compatibility.
Troubleshooting: install browser system dependencies if missing; inspect test output. Synthetic local targets only.

## Tiếng Việt

Node.js 22+, npm. Chạy các lệnh trên trong thư mục này.
Cài ba trình duyệt bằng npx playwright install chromium firefox webkit. Mong đợi ba test thành công. Bài tập: chạy --project=firefox; mong đợi một test. WebKit không chứng minh tương thích Safari trên thiết bị thật.
Khắc phục: cài thư viện hệ thống nếu thiếu; xem kết quả test. Chỉ dùng trang giả lập cục bộ.
