# k6-checks-thresholds

Execution unverified. Node 22+; install k6 separately and confirm with k6 version (version compatibility not verified). Start ../local-demo-server/server.mjs in another terminal.

Run `k6 run checks.js` from this directory. Use only the supplied loopback service. Stop server after practice.

Checks validate individual responses; thresholds determine run exit status. Exercise: change expected count to four, expect nonzero exit. / Check kiểm tra phản hồi; threshold quyết định mã thoát. Đổi số lượng thành 4 để thấy lỗi.

Troubleshooting / Khắc phục: check port 3000, Node version and k6 availability.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`checks.js`](checks.js) — Source or reference / Mã hoặc tài liệu.
<!-- sample-project-files:end -->
