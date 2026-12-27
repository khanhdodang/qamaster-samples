# Lesson 129 — Continuous integration for Playwright

Execution unverified.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`package.json`](package.json) — Configuration / Cấu hình.
- [`playwright.config.ts`](playwright.config.ts) — Configuration / Cấu hình.
- [`workflow-example.yml`](workflow-example.yml) — Configuration / Cấu hình.
- [`tests/`](tests/) — Project files / Tệp liên quan.
<!-- sample-project-files:end -->

## English

Node.js 22+, npm, Chromium. Run from this directory:

```sh
npm ci
npx playwright install chromium
npx playwright test
```

Expected one pass and HTML report. workflow-example.yml is an inactive teaching example. Review action versions and permissions before activation. Exercise: change Ready to Wrong in the assertion; expect failure and report, then restore Ready.
Troubleshooting: install browser system dependencies if missing; inspect assertion output. Local synthetic targets only.

## Tiếng Việt

Node.js 22+, npm, Chromium. Chạy các lệnh trên trong thư mục này.
Mong đợi một test thành công và báo cáo HTML. workflow-example.yml chỉ là ví dụ chưa kích hoạt. Kiểm tra phiên bản action và quyền trước khi dùng. Bài tập: đổi Ready thành Wrong trong assertion; mong đợi lỗi và báo cáo, sau đó khôi phục Ready.
Khắc phục: cài thư viện hệ thống nếu thiếu; xem thông báo assertion. Chỉ dùng trang giả lập cục bộ.
