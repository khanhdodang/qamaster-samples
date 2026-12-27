# Lesson 127 — Debugging with Inspector and Trace Viewer

Execution unverified.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`package.json`](package.json) — Configuration / Cấu hình.
- [`playwright.config.ts`](playwright.config.ts) — Configuration / Cấu hình.
- [`tests/`](tests/) — Project files / Tệp liên quan.
<!-- sample-project-files:end -->

## English

Node.js 22+, npm, Chromium. From this directory run:

```sh
npm ci
npx playwright install chromium
npx playwright test
```

Run npx playwright test --debug for Inspector; after a normal run open the trace.zip under test-results with npx playwright show-trace <path>. Exercise: change expected Done to Wrong, inspect the failure, then restore Done.
Troubleshooting: install browser OS dependencies if needed; inspect the failure output. All targets are synthetic local pages.

## Tiếng Việt

Node.js 22+, npm, Chromium. Chạy các lệnh trên trong thư mục này.
Chạy npx playwright test --debug để mở Inspector; sau khi chạy thường, mở trace.zip trong test-results bằng npx playwright show-trace <path>. Bài tập: đổi Done thành Wrong, xem lỗi rồi khôi phục Done.
Khắc phục: cài thư viện hệ thống cho trình duyệt nếu thiếu; xem thông báo lỗi. Chỉ dùng trang giả lập cục bộ.
