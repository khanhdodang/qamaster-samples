# Lesson 151 — Quality gates from test results

Execution unverified.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`gate.ts`](gate.ts) — Source or reference / Mã hoặc tài liệu.
- [`package.json`](package.json) — Configuration / Cấu hình.
- [`tests/`](tests/) — Project files / Tệp liên quan.
<!-- sample-project-files:end -->

## English

Node.js 22+, npm. Run here: `npm ci`, `npx playwright install chromium`, `npx playwright test`.
Expected one pass. This is a pure policy example using synthetic counts, not a report parser or deployed CI gate. Exercise: add an incomplete run with three passes and four expected; assert false.
Troubleshooting: inspect assertion output and install missing browser dependencies.

## Tiếng Việt

Node.js 22+, npm. Chạy các lệnh trên trong thư mục này.
Mong đợi một test thành công. Đây là ví dụ chính sách với số liệu giả lập, không phải parser báo cáo hoặc CI gate đã triển khai. Bài tập: thêm ba pass trên bốn test dự kiến; kiểm tra false.
Khắc phục: xem lỗi assertion và cài thư viện trình duyệt nếu thiếu.
