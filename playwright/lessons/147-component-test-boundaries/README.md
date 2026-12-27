# Lesson 147 — Component test boundaries

Execution unverified.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`component.ts`](component.ts) — Source or reference / Mã hoặc tài liệu.
- [`package.json`](package.json) — Configuration / Cấu hình.
- [`tests/`](tests/) — Project files / Tệp liên quan.
<!-- sample-project-files:end -->

## English

Node.js 22+, npm. Run from this directory: `npm ci`, `npx playwright install chromium`, `npx playwright test`.
Expected one pass. Isolate a plain DOM component with setContent; this is not the experimental React/Vue component-test runner. Exercise: start at 5 and expect 6. Integration and backend behavior require separate tests.
Troubleshooting: install browser system dependencies if missing; inspect assertion output. Synthetic local targets only.

## Tiếng Việt

Node.js 22+, npm. Chạy các lệnh trên trong thư mục này.
Mong đợi một test thành công. Cô lập component DOM bằng setContent; không phải runner component React/Vue thử nghiệm. Bài tập: bắt đầu từ 5 và mong đợi 6. Cần test riêng cho tích hợp và backend.
Khắc phục: cài thư viện hệ thống nếu thiếu; xem kết quả assertion. Chỉ dùng trang giả lập cục bộ.
