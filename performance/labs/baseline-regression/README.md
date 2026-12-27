# Baseline regression comparison

Node.js 22+. Synthetic data; execution unverified.

1. Read model.mjs and identify inputs and units.
2. Run `node --test model.test.mjs` from this directory.
3. Expected: one passing test. Change inputs and compare with the worked solution.

Compare lower-is-better metrics such as p95 latency with matched workloads, environments and windows. No statistical significance claim. / So sánh chỉ số càng thấp càng tốt trong điều kiện tương đương.

## Worked exercise / Bài tập có lời giải

Baseline 400 ms, candidate 460 ms, limit 10%: increase 15%, fail. / Tăng 15%, không đạt.

## Troubleshooting / Khắc phục

Check Node version, working directory and input units. / Kiểm tra phiên bản Node, thư mục và đơn vị đầu vào.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`model.mjs`](model.mjs) — Source or reference / Mã hoặc tài liệu.
- [`model.test.mjs`](model.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->
