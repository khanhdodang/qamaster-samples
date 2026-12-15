# Lesson 143 — Date, timezone and locale testing

Execution unverified.

## English
Node.js 22+, npm. Run from this directory: `npm ci`, `npx playwright install chromium`, `npx playwright test`.
Expected two passes. Fixed UTC instant avoids dependence on wall clock. Exercise: change instant to 2026-01-01T12:00:00Z; both dates should be 2026-1-1. Locale and timezone are independent settings.
Troubleshooting: install browser system dependencies if missing; inspect assertion output. Synthetic local targets only.

## Tiếng Việt
Node.js 22+, npm. Chạy các lệnh trên trong thư mục này.
Mong đợi hai test thành công. Dùng thời điểm UTC cố định. Bài tập: đổi thành 2026-01-01T12:00:00Z; cả hai ngày là 2026-1-1. Locale và múi giờ là hai cấu hình độc lập.
Khắc phục: cài thư viện hệ thống nếu thiếu; xem kết quả assertion. Chỉ dùng trang giả lập cục bộ.
