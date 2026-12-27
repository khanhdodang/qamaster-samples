# Lesson 208 — JSON Schema validation with Ajv

Node.js 22+, npm. Uses @playwright/test 1.66.0 and Ajv 8.17.1. No browser, credentials or remote schema resolution are required for the test.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`package.json`](package.json) — Configuration / Cấu hình.
- [`tests/`](tests/) — Project files / Tệp liên quan.
<!-- sample-project-files:end -->

## English

1. Open this lesson directory on your computer.
2. Run `npm ci` (the lockfile now includes Ajv and its transitive dependencies).
3. Run `npx playwright test`.
4. Read the inline schema and compare the valid product with the invalid object (wrong name type, negative price, unexpected field).

Expected: one test passes; validation returns true for the valid object and false for the invalid object. For practice, add an object missing the required name and expect false. If a negative case unexpectedly validates, examine `validate.errors`, required properties and `additionalProperties`. If installation fails, check Node/npm versions and dependency registry access; do not regenerate the lock unnecessarily.

## Tiếng Việt

1. Mở đúng thư mục bài học trên máy tính.
2. Chạy `npm ci` (lockfile đã có Ajv và các phụ thuộc gián tiếp).
3. Chạy `npx playwright test`.
4. Đọc schema nội tuyến và so sánh sản phẩm hợp lệ với object không hợp lệ (name sai kiểu, price âm, trường ngoài cho phép).

Mong đợi: một test đạt; kết quả xác thực là true cho object hợp lệ và false cho object không hợp lệ. Bài tập: thêm object thiếu name bắt buộc và mong đợi false. Nếu ca âm tính bất ngờ hợp lệ, xem `validate.errors`, trường bắt buộc và `additionalProperties`. Nếu cài đặt lỗi, kiểm tra phiên bản Node/npm và quyền truy cập registry; không tạo lại lockfile khi không cần.

## Local verification / Xác minh cục bộ (2026-12-24)

Node v24.24.0, npm 11.21.3. Repaired the lock with `npm install --package-lock-only --ignore-scripts --no-audit --no-fund --registry=https://registry.npmjs.org`, then installed with `npm ci --ignore-scripts --no-audit --no-fund --registry=https://registry.npmjs.org`. Executed `npx --no-install playwright test`: **1 passed (1.5s)**, one worker. No browser, live API, remote schema, CI or production credential was used.

Đã sửa lockfile, cài phụ thuộc và chạy test cục bộ với Node/npm nêu trên: **1 test đạt (1,5 giây)**, một worker. Không chạy browser, API thật, schema từ xa, CI hay dùng thông tin xác thực production.
