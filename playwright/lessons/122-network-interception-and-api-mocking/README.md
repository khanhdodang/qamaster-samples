# Lesson 122 — Network interception and API mocking

Execution status: not verified.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`package.json`](package.json) — Configuration / Cấu hình.
- [`tests/`](tests/) — Project files / Tệp liên quan.
<!-- sample-project-files:end -->

## English

Intercept both page and API locally; assert success and 503 behavior.

Prerequisites: Node.js 22+, npm, Chromium.

```sh
npm ci
npx playwright install chromium
npx playwright test --browser=chromium
```

Expected: one passing test. No real credentials or external test target.
Troubleshooting: install Chromium and its OS dependencies if missing; inspect assertion output for mismatches.
Exercise and solution: Change the mock item name and expected text together.

## Tiếng Việt

Giả lập trang và API cục bộ; kiểm tra thành công và lỗi 503.

Yêu cầu: Node.js 22+, npm, Chromium. Chạy các lệnh ở trên trong thư mục này.
Kết quả mong đợi: một test thành công. Không dùng thông tin đăng nhập thật hoặc hệ thống bên ngoài.
Khắc phục: cài Chromium và thư viện hệ thống nếu thiếu; kiểm tra thông báo assertion.
Bài tập và lời giải: Đổi tên dữ liệu giả lập và nội dung mong đợi.
