# k6-smoke

Execution unverified. Node 22+; install k6 separately and confirm with k6 version (version compatibility not verified). Start ../local-demo-server/server.mjs in another terminal.

Run `k6 run smoke.js` from this directory. Use only the supplied loopback service. Stop server after practice.

One VU for ten seconds; expected successful checks and threshold exit zero on a healthy local service. / Một VU trong 10 giây; mong đợi check và threshold đạt.

Troubleshooting / Khắc phục: check port 3000, Node version and k6 availability.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`smoke.js`](smoke.js) — Source or reference / Mã hoặc tài liệu.
<!-- sample-project-files:end -->
