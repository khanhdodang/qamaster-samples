# k6-parameterization

Execution unverified. Node 22+ and separately installed k6 (version compatibility unverified). In another terminal run `node ../local-demo-server/server.mjs` from this directory. Then run `k6 run data.js`. Stop the server with Ctrl+C. Loopback only.

SharedArray loads synthetic read-only data; iteration index selects a row deterministically. Six iterations cover each of three rows twice. / SharedArray tải dữ liệu chỉ đọc; sáu iteration dùng mỗi dòng hai lần.

Exercise / Bài tập: change one expected response to an incorrect value and observe the threshold failure, then restore it. / Đổi kết quả mong đợi thành sai, quan sát threshold lỗi rồi khôi phục.

Troubleshooting: check k6 version, port 3000 and server health.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`data.js`](data.js) — Source or reference / Mã hoặc tài liệu.
- [`products.json`](products.json) — Configuration / Cấu hình.
<!-- sample-project-files:end -->
