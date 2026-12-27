# Lesson 140 — Frames and iframe boundaries

Execution unverified.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`package.json`](package.json) — Configuration / Cấu hình.
- [`tests/`](tests/) — Project files / Tệp liên quan.
<!-- sample-project-files:end -->

## English

Node.js 22+, npm. Run from this directory: `npm ci`, `npx playwright install chromium`, `npx playwright test`.
Expected one pass. Frame locator scopes actions to the iframe; outer input stays unchanged. Exercise: change synthetic to learner and update expected frame status. This local srcdoc example does not prove cross-origin payment integration.
Troubleshooting: install browser system dependencies if missing; inspect assertion output. Synthetic local targets only.

## Tiếng Việt

Node.js 22+, npm. Chạy các lệnh trên trong thư mục này.
Mong đợi một test thành công. Frame locator giới hạn thao tác trong iframe; input ngoài không đổi. Bài tập: đổi synthetic thành learner và cập nhật status mong đợi. Ví dụ srcdoc không chứng minh tích hợp thanh toán khác origin.
Khắc phục: cài thư viện hệ thống nếu thiếu; xem kết quả assertion. Chỉ dùng trang giả lập cục bộ.
