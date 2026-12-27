# Lesson 124 — Custom fixtures and dependency scope

Execution status: not verified.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`package.json`](package.json) — Configuration / Cấu hình.
- [`tests/`](tests/) — Project files / Tệp liên quan.
<!-- sample-project-files:end -->

## English

Use a test-scoped fixture with cleanup and independent state.

Prerequisites: Node.js 22+, npm, Chromium.

```sh
npm ci
npx playwright install chromium
npx playwright test --browser=chromium
```

Expected: two passing tests. No real credentials or external test target.
Troubleshooting: install Chromium and its OS dependencies if missing; inspect assertion output for mismatches.
Exercise and solution: Add a third test that adds a different item and asserts its own cart.

## Tiếng Việt

Dùng fixture phạm vi test với dọn dẹp và trạng thái độc lập.

Yêu cầu: Node.js 22+, npm, Chromium. Chạy các lệnh ở trên trong thư mục này.
Kết quả mong đợi: hai test thành công. Không dùng thông tin đăng nhập thật hoặc hệ thống bên ngoài.
Khắc phục: cài Chromium và thư viện hệ thống nếu thiếu; kiểm tra thông báo assertion.
Bài tập và lời giải: Thêm test thứ ba với sản phẩm khác và kiểm tra giỏ hàng riêng.
