# Ramp-up calculator

Node.js 22+. Synthetic data; execution unverified.

1. Read model.mjs and identify inputs and units.
2. Run `node --test model.test.mjs` from this directory.
3. Expected: one passing test. Change inputs and compare with the worked solution.

Average VU change per second; negative means ramp-down. / Thay đổi VU trung bình mỗi giây; âm là giảm tải.

## Worked exercise / Bài tập có lời giải

Ramp 20 to 100 over 40 seconds: (100−20)/40 = 2 VU/s. / Tăng 20 lên 100 trong 40 giây: 2 VU/s.

## Troubleshooting / Khắc phục

Check Node version, working directory and input units. / Kiểm tra phiên bản Node, thư mục và đơn vị đầu vào.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`model.mjs`](model.mjs) — Source or reference / Mã hoặc tài liệu.
- [`model.test.mjs`](model.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->
