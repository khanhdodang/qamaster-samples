# Lesson 230 — Parallel API tests and data collisions

Execution unverified. Node.js 22+, npm. Run npm ci then npx playwright test. Local synthetic service only.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`package.json`](package.json) — Configuration / Cấu hình.
- [`server.ts`](server.ts) — Source or reference / Mã hoặc tài liệu.
- [`tests/`](tests/) — Project files / Tệp liên quan.
<!-- sample-project-files:end -->

## English

Run npx playwright test --workers=2. Four independent fixtures use unique IDs and ephemeral ports. Exercise: increase workers and confirm four passes. This is not a shared database concurrency benchmark.
Troubleshooting: check Node and loopback permissions.

## Tiếng Việt

Chạy npx playwright test --workers=2. Bốn fixture độc lập dùng ID duy nhất và cổng tạm. Bài tập: tăng worker và kiểm tra bốn test thành công.
Chạy các lệnh trên. Kiểm tra Node và quyền loopback nếu lỗi.
