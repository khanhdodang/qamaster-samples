# k6-scenarios-executors

Execution unverified. Node 22+ and separately installed k6 (version compatibility unverified). In another terminal run `node ../local-demo-server/server.mjs` from this directory. Then run `k6 run scenarios.js`. Stop the server with Ctrl+C. Loopback only.

Closed model controls VUs; open model controls iteration arrival rate. Each iteration sends one request. Inspect dropped_iterations. / Mô hình đóng kiểm soát VU; mô hình mở kiểm soát tốc độ iteration. Xem dropped_iterations.

Exercise / Bài tập: change one expected response to an incorrect value and observe the threshold failure, then restore it. / Đổi kết quả mong đợi thành sai, quan sát threshold lỗi rồi khôi phục.

Troubleshooting: check k6 version, port 3000 and server health.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`scenarios.js`](scenarios.js) — Source or reference / Mã hoặc tài liệu.
<!-- sample-project-files:end -->
