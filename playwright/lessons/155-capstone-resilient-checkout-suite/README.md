# Lesson 155 — Capstone: resilient checkout suite

Execution unverified.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`checkout.ts`](checkout.ts) — Source or reference / Mã hoặc tài liệu.
- [`package.json`](package.json) — Configuration / Cấu hình.
- [`playwright.config.ts`](playwright.config.ts) — Configuration / Cấu hình.
- [`tests/`](tests/) — Project files / Tệp liên quan.
<!-- sample-project-files:end -->

## English

Node.js 22+, npm. Run here: `npm ci`, `npx playwright install chromium`, `npx playwright test`.
Expected three passes, one smoke test with --grep @smoke. Page object owns interactions, specs own assertions. Exercise: add quantity 3 and expect Order accepted: 45. This is a synthetic checkout, not real payment integration.
Troubleshooting: inspect assertion output and install missing browser dependencies.

## Tiếng Việt

Node.js 22+, npm. Chạy các lệnh trên trong thư mục này.
Mong đợi ba test thành công, một smoke test với --grep @smoke. Page object quản lý thao tác, spec quản lý assertion. Bài tập: thêm số lượng 3 và mong đợi Order accepted: 45. Đây là checkout giả lập, không tích hợp thanh toán thật.
Khắc phục: xem lỗi assertion và cài thư viện trình duyệt nếu thiếu.
