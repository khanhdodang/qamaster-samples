# Lesson 229 — Environment configuration and baseURL

Execution unverified. Node.js 22+, npm. Run npm ci then npx playwright test. Local synthetic service only.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`package.json`](package.json) — Configuration / Cấu hình.
- [`server.ts`](server.ts) — Source or reference / Mã hoặc tài liệu.
- [`tests/`](tests/) — Project files / Tệp liên quan.
<!-- sample-project-files:end -->

## English

The fixture supplies the environment URL; the validator rejects non-loopback targets. Exercise: reject credentials in the URL. No external environment is contacted.
Troubleshooting: check Node and loopback permissions.

## Tiếng Việt

Fixture cung cấp URL môi trường; validator từ chối đích ngoài loopback. Bài tập: từ chối thông tin xác thực trong URL.
Chạy các lệnh trên. Kiểm tra Node và quyền loopback nếu lỗi.
