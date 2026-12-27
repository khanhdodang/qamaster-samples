# Lesson 150 — Trace retention and privacy

Execution unverified.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`package.json`](package.json) — Configuration / Cấu hình.
- [`playwright.config.ts`](playwright.config.ts) — Configuration / Cấu hình.
- [`tests/`](tests/) — Project files / Tệp liên quan.
<!-- sample-project-files:end -->

## English

Node.js 22+, npm. Run from this directory: `npm ci`, `npx playwright install chromium`, `npx playwright test`.
Expected one pass and no retained trace on success. Exercise: change expected value to WRONG, run again, inspect trace.zip locally, then restore the assertion and delete the generated test-results directory. Traces may include DOM, network, screenshots and source; never enter real secrets. Retention mode is not redaction. Review artifact access and retention before uploading.
Troubleshooting: install browser system dependencies if missing; inspect assertion output. Synthetic local targets only.

## Tiếng Việt

Node.js 22+, npm. Chạy các lệnh trên trong thư mục này.
Mong đợi một test thành công và không giữ trace khi pass. Bài tập: đổi giá trị mong đợi thành WRONG, chạy lại, xem trace.zip cục bộ, khôi phục assertion và xóa thư mục test-results được tạo. Trace có thể chứa DOM, network, ảnh và mã nguồn; không nhập bí mật thật. Chế độ lưu trace không phải che dữ liệu. Kiểm tra quyền và thời hạn lưu trước khi tải lên.
Khắc phục: cài thư viện hệ thống nếu thiếu; xem kết quả assertion. Chỉ dùng trang giả lập cục bộ.
