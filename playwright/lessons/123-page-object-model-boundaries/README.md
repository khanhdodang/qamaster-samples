# Lesson 123 — Page Object Model boundaries

Execution status: not verified.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`package.json`](package.json) — Configuration / Cấu hình.
- [`tests/`](tests/) — Project files / Tệp liên quan.
<!-- sample-project-files:end -->

## English

Keep locators and actions in a page object; business assertions stay in the test.

Prerequisites: Node.js 22+, npm, Chromium.

```sh
npm ci
npx playwright install chromium
npx playwright test --browser=chromium
```

Expected: one passing test. No real credentials or external test target.
Troubleshooting: install Chromium and its OS dependencies if missing; inspect assertion output for mismatches.
Exercise and solution: Confirm quantity 5 and assert 5.

## Tiếng Việt

Giữ locator và thao tác trong page object; assertion nghiệp vụ nằm trong test.

Yêu cầu: Node.js 22+, npm, Chromium. Chạy các lệnh ở trên trong thư mục này.
Kết quả mong đợi: một test thành công. Không dùng thông tin đăng nhập thật hoặc hệ thống bên ngoài.
Khắc phục: cài Chromium và thư viện hệ thống nếu thiếu; kiểm tra thông báo assertion.
Bài tập và lời giải: Xác nhận số lượng 5 và kiểm tra kết quả 5.
