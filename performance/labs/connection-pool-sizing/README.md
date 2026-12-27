# Connection pool sizing / Định cỡ connection pool

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`model.mjs`](model.mjs) — Source or reference / Mã hoặc tài liệu.
- [`model.test.mjs`](model.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

Node.js 22+. Synthetic data; model only, execution of the named load tool is not part of this lab.

A connection pool must hold the number of connections in use at the same time. Little's Law gives that number: arrival rate times hold time. Headroom keeps the pool away from saturation, where waiting grows steeply.

1. Run `node --test model.test.mjs`.
2. Raise the hold time to 0.3 s and predict the new pool size before running.
3. Expected: three passing tests. Raising the pool without checking the database limit can move the bottleneck (see lecture 526).

Synthetic inputs only.

## Tiếng Việt

Node.js 22+. Dữ liệu giả lập; chỉ là mô hình, không chạy công cụ tải được nêu trong lab này.

Connection pool phải có đủ kết nối dùng đồng thời. Định luật Little cho con số đó: tốc độ đến nhân thời gian giữ kết nối. Dư địa (headroom) giữ pool xa mức bão hòa, nơi thời gian chờ tăng mạnh.

1. Chạy `node --test model.test.mjs`.
2. Tăng thời gian giữ lên 0,3 giây và dự đoán kích thước pool mới trước khi chạy.
3. Kỳ vọng: ba test đạt. Tăng pool mà không kiểm tra giới hạn cơ sở dữ liệu có thể chuyển nút thắt (xem bài 526).

Chỉ dùng đầu vào giả lập.
