# Lesson 210 — Consumer-driven contract boundaries

Execution unverified. Node.js 22+, npm. Run `npm ci` and `npx playwright test`.

English: consumer assertions should verify only fields it consumes; additive provider fields remain compatible. Exercise: remove required price and assert the contract fails.

Tiếng Việt: assertion của consumer chỉ kiểm tra trường nó sử dụng; trường provider bổ sung vẫn tương thích. Bài tập: xóa price bắt buộc và kiểm tra contract thất bại.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`package.json`](package.json) — Configuration / Cấu hình.
- [`tests/`](tests/) — Project files / Tệp liên quan.
<!-- sample-project-files:end -->
