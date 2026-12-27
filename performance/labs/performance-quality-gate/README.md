# Performance quality gate

Node.js 22+. Run `node --test model.test.mjs`. No dependencies or network. Expected one passing test; execution unverified.

Illustrative thresholds: p95 ≤800 ms, RPS ≥250, errors ≤1%; not release approval. / Ngưỡng minh họa, không phải phê duyệt release.

Exercise / Bài tập: change the synthetic inputs and calculate the expected output before running the test. / Đổi dữ liệu giả lập và tính kết quả trước khi chạy.

Troubleshooting / Khắc phục: run from this directory with Node 22+.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`model.mjs`](model.mjs) — Source or reference / Mã hoặc tài liệu.
- [`model.test.mjs`](model.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->
