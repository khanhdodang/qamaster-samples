# Lesson 145 — API setup for UI tests

Execution unverified.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`package.json`](package.json) — Configuration / Cấu hình.
- [`tests/`](tests/) — Project files / Tệp liên quan.
<!-- sample-project-files:end -->

## English

Node.js 22+, npm. Run from this directory: `npm ci`, `npx playwright install chromium`, `npx playwright test`.
Expected one pass. Start an isolated loopback server on an ephemeral port, seed through APIRequestContext, verify UI, clear data and stop server in finally. Exercise: change product name and expected UI text. No production endpoint or credentials.
Troubleshooting: install browser system dependencies if missing; inspect assertion output. Synthetic local targets only.

## Tiếng Việt

Node.js 22+, npm. Chạy các lệnh trên trong thư mục này.
Mong đợi một test thành công. Khởi động server loopback với cổng tự chọn, tạo dữ liệu qua APIRequestContext, kiểm tra UI, xóa dữ liệu và dừng server trong finally. Bài tập: đổi tên sản phẩm và nội dung UI mong đợi. Không dùng endpoint production hoặc thông tin đăng nhập.
Khắc phục: cài thư viện hệ thống nếu thiếu; xem kết quả assertion. Chỉ dùng trang giả lập cục bộ.
