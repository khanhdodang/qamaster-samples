# Lesson 152 — Safe test account provisioning

Execution unverified.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`package.json`](package.json) — Configuration / Cấu hình.
- [`tests/`](tests/) — Project files / Tệp liên quan.
<!-- sample-project-files:end -->

## English

Node.js 22+, npm. Run here: `npm ci`, `npx playwright install chromium`, `npx playwright test`.
Expected one pass. Fixture owns synthetic account lifecycle in memory; no real signup, mail or credentials. Exercise: add another test using account and verify its ID exists. Cleanup is fixture-scoped.
Troubleshooting: inspect assertion output and install missing browser dependencies.

## Tiếng Việt

Node.js 22+, npm. Chạy các lệnh trên trong thư mục này.
Mong đợi một test thành công. Fixture quản lý tài khoản giả lập trong bộ nhớ; không đăng ký thật, gửi mail hoặc dùng thông tin đăng nhập. Bài tập: thêm test dùng account và kiểm tra ID tồn tại.
Khắc phục: xem lỗi assertion và cài thư viện trình duyệt nếu thiếu.
