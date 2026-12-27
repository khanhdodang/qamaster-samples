# Lesson 222 — Idempotency keys and duplicate payments

Execution unverified. Node.js 22+, npm. Run `npm ci` then `npx playwright test`. Expected one pass; no browser required.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`package.json`](package.json) — Configuration / Cấu hình.
- [`server.ts`](server.ts) — Source or reference / Mã hoặc tài liệu.
- [`tests/`](tests/) — Project files / Tệp liên quan.
<!-- sample-project-files:end -->

## English

Synthetic ledger only; no payment provider. Exercise: use a different key and expect two records. Production idempotency requires atomic persistence.
Troubleshooting: check Node and loopback permissions.

## Tiếng Việt

Chỉ sổ cái giả lập, không thanh toán thật. Bài tập: dùng key khác và mong đợi hai bản ghi.
Chạy các lệnh trên; mong đợi một test thành công. Kiểm tra Node và quyền loopback.
