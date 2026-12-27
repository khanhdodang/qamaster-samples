# Lesson 128 — HTML and JUnit reporting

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

After running, inspect reports/junit.xml and run npx playwright show-report. Exercise: add another passing assertion test; expect two test cases in JUnit.
Troubleshooting: install browser OS dependencies if needed; inspect the failure output. All targets are synthetic local pages.

## Tiếng Việt

Node.js 22+, npm, Chromium. Chạy các lệnh trên trong thư mục này.
Sau khi chạy, xem reports/junit.xml và chạy npx playwright show-report. Bài tập: thêm một test thành công; mong đợi hai test case trong JUnit.
Khắc phục: cài thư viện hệ thống cho trình duyệt nếu thiếu; xem thông báo lỗi. Chỉ dùng trang giả lập cục bộ.
