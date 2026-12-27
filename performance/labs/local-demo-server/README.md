# local-demo-server

Execution unverified. Node 22+; no external dependency.

Run `node --test server.test.mjs` from this directory. Use only the supplied loopback service. Stop server after practice.

Start with node server.mjs; GET /health returns ready, GET /products returns three fixed records. Stop with Ctrl+C. Port 3000 must be free. / Khởi động server, kiểm tra health và danh sách ba sản phẩm; dừng bằng Ctrl+C.

Troubleshooting / Khắc phục: check port 3000, Node version and k6 availability.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`server.mjs`](server.mjs) — Source or reference / Mã hoặc tài liệu.
- [`server.test.mjs`](server.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->
