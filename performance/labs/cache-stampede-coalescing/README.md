# Cache stampede and coalescing / Cache stampede và gộp yêu cầu

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`model.mjs`](model.mjs) — Source or reference / Mã hoặc tài liệu.
- [`model.test.mjs`](model.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

Node.js 22+. Synthetic data; model only, execution of the named load tool is not part of this lab.

A cache stampede happens when a popular entry expires and many requests miss at once. Without protection, every miss reaches the database. Coalescing (single-flight) lets one request refresh the value while the others wait for it.

1. Run `node --test model.test.mjs`.
2. Predict the database calls for 1000 concurrent misses with coalescing before running.
3. Expected: three passing tests. This model counts calls only; it does not measure latency or the real cache.

Synthetic counts. Verify the real cache behaviour with a load run and traces (lecture 525).

## Tiếng Việt

Node.js 22+. Dữ liệu giả lập; chỉ là mô hình, không chạy công cụ tải được nêu trong lab này.

Cache stampede xảy ra khi một mục phổ biến hết hạn và nhiều yêu cầu trượt cùng lúc. Nếu không có bảo vệ, mỗi lần trượt đều đến cơ sở dữ liệu. Gộp yêu cầu (single-flight) cho phép một yêu cầu làm mới giá trị trong khi các yêu cầu khác chờ kết quả đó.

1. Chạy `node --test model.test.mjs`.
2. Dự đoán số lời gọi cơ sở dữ liệu cho 1000 lần trượt đồng thời khi có gộp trước khi chạy.
3. Kỳ vọng: ba test đạt. Mô hình chỉ đếm lời gọi; không đo độ trễ hay cache thật. Kiểm chứng bằng tải thật và trace (bài 525).

Chỉ là số đếm giả lập.
