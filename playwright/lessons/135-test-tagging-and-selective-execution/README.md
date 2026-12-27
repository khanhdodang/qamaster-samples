# Lesson 135 — Test tagging and selective execution

Execution unverified.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`package.json`](package.json) — Configuration / Cấu hình.
- [`playwright.config.ts`](playwright.config.ts) — Configuration / Cấu hình.
- [`tests/`](tests/) — Project files / Tệp liên quan.
<!-- sample-project-files:end -->

## English

Node.js 22+, npm. Run from this directory: `npm ci`, `npx playwright install chromium`, `npx playwright test`.
Expected two passes for full run. Run npx playwright test --grep @smoke for one smoke test, or --grep-invert @smoke for one regression test. Exercise: add @smoke to the second test; smoke selection should now contain two tests. Tags select tests, not evidence of adequate coverage.
Troubleshooting: install browser system dependencies if missing; inspect test output. Synthetic local targets only.

## Tiếng Việt

Node.js 22+, npm. Chạy các lệnh trên trong thư mục này.
Mong đợi hai test thành công khi chạy toàn bộ. Chạy npx playwright test --grep @smoke để chọn một smoke test hoặc --grep-invert @smoke để chọn một regression test. Bài tập: thêm @smoke vào test thứ hai; nhóm smoke có hai test. Tag chỉ chọn test, không chứng minh độ bao phủ.
Khắc phục: cài thư viện hệ thống nếu thiếu; xem kết quả test. Chỉ dùng trang giả lập cục bộ.
