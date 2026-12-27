# Lesson 144 — Permissions and browser settings

Execution unverified.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`package.json`](package.json) — Configuration / Cấu hình.
- [`tests/`](tests/) — Project files / Tệp liên quan.
<!-- sample-project-files:end -->

## English

Node.js 22+, npm. Run from this directory: `npm ci`, `npx playwright install chromium`, `npx playwright test`.
Expected one pass in Chromium. Grant permission only to the local secure-context origin and clear it afterward. Coordinates are synthetic. Exercise: change latitude to 20 and update expected coordinates. Browser permissions differ across engines.
Troubleshooting: install browser system dependencies if missing; inspect assertion output. Synthetic local targets only.

## Tiếng Việt

Node.js 22+, npm. Chạy các lệnh trên trong thư mục này.
Mong đợi một test thành công trên Chromium. Chỉ cấp quyền cho origin cục bộ an toàn và xóa quyền sau test. Tọa độ giả lập. Bài tập: đổi vĩ độ thành 20 và cập nhật tọa độ mong đợi. Quyền khác nhau giữa các trình duyệt.
Khắc phục: cài thư viện hệ thống nếu thiếu; xem kết quả assertion. Chỉ dùng trang giả lập cục bộ.
