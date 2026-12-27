# Lesson 125 — Test data factories and cleanup

Execution unverified.

English: Node.js 22+, npm. Run `npm ci` then `npx playwright test` in this directory. Expected: one passing test. Synthetic records use unique IDs and targeted cleanup. If installation fails, check Node and registry access. Exercise: add a third record; solution: assert size three and delete its ID in finally.

Tiếng Việt: Node.js 22+, npm. Chạy `npm ci` rồi `npx playwright test`. Mong đợi một test thành công. Dữ liệu giả lập có ID riêng và được dọn dẹp theo ID. Nếu cài đặt lỗi, kiểm tra Node và registry. Bài tập: thêm bản ghi thứ ba; lời giải: kiểm tra số lượng ba và xóa ID trong finally.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`package.json`](package.json) — Configuration / Cấu hình.
- [`tests/`](tests/) — Project files / Tệp liên quan.
<!-- sample-project-files:end -->
