# Lesson 130 — Advanced framework architecture

Execution unverified.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`data.ts`](data.ts) — Source or reference / Mã hoặc tài liệu.
- [`fixtures.ts`](fixtures.ts) — Source or reference / Mã hoặc tài liệu.
- [`package.json`](package.json) — Configuration / Cấu hình.
- [`pages/`](pages/) — Project files / Tệp liên quan.
- [`tests/`](tests/) — Project files / Tệp liên quan.
<!-- sample-project-files:end -->

## English

Node.js 22+, npm, Chromium. Run from this directory:

```sh
npm ci
npx playwright install chromium
npx playwright test
```

Expected one pass. Test imports fixture, fixture constructs page object, data factory supplies inputs; assertions stay in spec. Exercise: use quantity 3 and price 15; assert 45.
Troubleshooting: install browser system dependencies if missing; inspect assertion output. Local synthetic targets only.

## Tiếng Việt

Node.js 22+, npm, Chromium. Chạy các lệnh trên trong thư mục này.
Mong đợi một test thành công. Test dùng fixture, fixture tạo page object, data factory cung cấp dữ liệu; assertion nằm trong spec. Bài tập: số lượng 3 và giá 15; kiểm tra 45.
Khắc phục: cài thư viện hệ thống nếu thiếu; xem thông báo assertion. Chỉ dùng trang giả lập cục bộ.
