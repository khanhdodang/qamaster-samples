# Lesson 148 — Monorepo configuration

Execution unverified.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`package.json`](package.json) — Configuration / Cấu hình.
- [`playwright.config.ts`](playwright.config.ts) — Configuration / Cấu hình.
- [`packages/`](packages/) — Project files / Tệp liên quan.
<!-- sample-project-files:end -->

## English

Node.js 22+, npm. Run from this directory: `npm ci`, `npx playwright install chromium`, `npx playwright test`.
Expected two passes from separate package test directories using one root configuration. Run --project=admin for one pass. Exercise: add a third package and project. This is a directory-layout demonstration, not a full npm workspace.
Troubleshooting: install browser system dependencies if missing; inspect assertion output. Synthetic local targets only.

## Tiếng Việt

Node.js 22+, npm. Chạy các lệnh trên trong thư mục này.
Mong đợi hai test thành công từ hai thư mục package với cấu hình chung. Chạy --project=admin để chọn một test. Bài tập: thêm package và project thứ ba. Đây là ví dụ cấu trúc thư mục, không phải npm workspace đầy đủ.
Khắc phục: cài thư viện hệ thống nếu thiếu; xem kết quả assertion. Chỉ dùng trang giả lập cục bộ.
