# Little's Law

Node.js 22+. Synthetic data; execution unverified.

1. Read model.mjs and identify inputs and units.
2. Run `node --test model.test.mjs` from this directory.
3. Expected: one passing test. Change inputs and compare with the worked solution.

L = λW, stable system, same population and observation window, requests/s and seconds. Average in-flight requests, not VUs. / Hệ ổn định, cùng phạm vi đo; số request đang xử lý trung bình, không phải VU.

## Worked exercise / Bài tập có lời giải

300 requests/s × 0.2 seconds = 60 in-flight requests. / 300 request/giây × 0,2 giây = 60 request.

## Troubleshooting / Khắc phục

Check Node version, working directory and input units. / Kiểm tra phiên bản Node, thư mục và đơn vị đầu vào.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`model.mjs`](model.mjs) — Source or reference / Mã hoặc tài liệu.
- [`model.test.mjs`](model.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->
