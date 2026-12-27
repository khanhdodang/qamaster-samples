# Load, stress and spike profiles

Node.js 22+. Synthetic data; execution unverified.

1. Read model.mjs and identify inputs and units.
2. Run `node --test model.test.mjs` from this directory.
3. Expected: one passing test. Change inputs and compare with the worked solution.

Five equally spaced target VU points; interpolate between points for a ramp, or use steps for a spike. Not a load generator. / Năm điểm VU cách đều; nội suy khi ramp, đổi bậc khi spike. Không tạo tải thật.

## Worked exercise / Bài tập có lời giải

For baseline 20 and peak 100, stress points are [0,20,60,100,0]. / Với baseline 20 và peak 100, kết quả stress là [0,20,60,100,0].

## Troubleshooting / Khắc phục

Check Node version, working directory and input units. / Kiểm tra phiên bản Node, thư mục và đơn vị đầu vào.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`model.mjs`](model.mjs) — Source or reference / Mã hoặc tài liệu.
- [`model.test.mjs`](model.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->
