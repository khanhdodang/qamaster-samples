# Lesson 138 — Downloads and temporary files

Execution unverified.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`package.json`](package.json) — Configuration / Cấu hình.
- [`playwright.config.ts`](playwright.config.ts) — Configuration / Cấu hình.
- [`tests/`](tests/) — Project files / Tệp liên quan.
<!-- sample-project-files:end -->

## English

Node.js 22+, npm. Run from this directory: `npm ci`, `npx playwright install chromium`, `npx playwright test`.
Expected one pass. Register event before clicking; save to an isolated temporary directory; clean only that directory in finally. Exercise: change payload to demo v2 and update expected bytes.
Troubleshooting: install browser system dependencies if missing; inspect assertion output. Synthetic local targets only.

## Tiếng Việt

Node.js 22+, npm. Chạy các lệnh trên trong thư mục này.
Mong đợi một test thành công. Đăng ký sự kiện trước khi nhấn; lưu vào thư mục tạm riêng và chỉ xóa thư mục đó trong finally. Bài tập: đổi nội dung thành demo v2 và cập nhật giá trị mong đợi.
Khắc phục: cài thư viện hệ thống nếu thiếu; xem kết quả assertion. Chỉ dùng trang giả lập cục bộ.
