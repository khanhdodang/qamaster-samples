# Capacity instance planner / Lập kế hoạch số instance

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`model.mjs`](model.mjs) — Source or reference / Mã hoặc tài liệu.
- [`model.test.mjs`](model.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

Node.js 22+. Synthetic data; model only, execution of the named load tool is not part of this lab.

Capacity planning divides the peak load by the measured per-instance capacity, then adds headroom for spikes and failures. The per-instance figure must be measured at the NFR target, not taken from a spec sheet.

1. Run `node --test model.test.mjs`.
2. Change the headroom to 0.4 and predict the new count before running.
3. Expected: three passing tests. The result is a planning estimate, not a validation.

Synthetic inputs only. Validate the chosen count with a soak test (lecture 535).

## Tiếng Việt

Node.js 22+. Dữ liệu giả lập; chỉ là mô hình, không chạy công cụ tải được nêu trong lab này.

Lập kế hoạch công suất chia tải đỉnh cho công suất đo được trên mỗi instance, rồi thêm dư địa cho đột biến và sự cố. Con số trên mỗi instance phải đo ở mục tiêu NFR, không lấy từ tài liệu kỹ thuật.

1. Chạy `node --test model.test.mjs`.
2. Đổi dư địa thành 0,4 và dự đoán số lượng mới trước khi chạy.
3. Kỳ vọng: ba test đạt. Kết quả là ước tính lập kế hoạch, không phải xác nhận.

Chỉ dùng đầu vào giả lập. Xác nhận số lượng đã chọn bằng kiểm thử ngâm (bài 535).
