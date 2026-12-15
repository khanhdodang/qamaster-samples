# Lesson 132 — Visual and accessibility checks

Execution unverified.

## English
Node.js 22+, npm. Run from this directory: `npm ci`, `npx playwright install chromium`, then follow the instructions below and run `npx playwright test`.
First run npx playwright test --update-snapshots to create a local baseline; inspect it before running again. Expected one pass after baseline creation. Exercise: change background color, observe mismatch, restore white. Semantic and keyboard checks are not a complete accessibility audit; baseline is not supplied.
Troubleshooting: install browser system dependencies if missing; inspect test output. Synthetic local targets only.

## Tiếng Việt
Node.js 22+, npm. Chạy các lệnh trên trong thư mục này.
Lần đầu chạy npx playwright test --update-snapshots để tạo baseline cục bộ; kiểm tra ảnh rồi chạy lại. Mong đợi một test thành công. Bài tập: đổi màu nền, xem khác biệt, khôi phục màu trắng. Kiểm tra ngữ nghĩa và bàn phím không phải audit accessibility đầy đủ; chưa có baseline đi kèm.
Khắc phục: cài thư viện hệ thống nếu thiếu; xem kết quả test. Chỉ dùng trang giả lập cục bộ.
