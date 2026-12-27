# Lesson 121 — Authentication state and secret handling

Execution status: not verified.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`package.json`](package.json) — Configuration / Cấu hình.
- [`tests/`](tests/) — Project files / Tệp liên quan.
<!-- sample-project-files:end -->

## English

Restore synthetic local storage without writing credentials to disk. This demonstrates state reuse, not real authentication.

Prerequisites: Node.js 22+, npm, Chromium.

```sh
npm ci
npx playwright install chromium
npx playwright test --browser=chromium
```

Expected: one passing test. No real credentials or external test target.
Troubleshooting: install Chromium and its OS dependencies if missing; inspect assertion output for mismatches.
Exercise and solution: Change the synthetic user and assert the restored value.

## Tiếng Việt

Khôi phục local storage giả lập, không ghi thông tin đăng nhập ra đĩa. Đây không phải xác thực thật.

Yêu cầu: Node.js 22+, npm, Chromium. Chạy các lệnh ở trên trong thư mục này.
Kết quả mong đợi: một test thành công. Không dùng thông tin đăng nhập thật hoặc hệ thống bên ngoài.
Khắc phục: cài Chromium và thư viện hệ thống nếu thiếu; kiểm tra thông báo assertion.
Bài tập và lời giải: Đổi người dùng giả lập và kiểm tra giá trị khôi phục.
