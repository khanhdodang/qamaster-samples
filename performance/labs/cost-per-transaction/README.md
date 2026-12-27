# Cost per transaction / Chi phí mỗi giao dịch

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`model.mjs`](model.mjs) — Source or reference / Mã hoặc tài liệu.
- [`model.test.mjs`](model.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

Node.js 22+. Synthetic data; model only, execution of the named load tool is not part of this lab.

Cost per transaction links performance to money. Use the successful transactions in the window, not the attempted ones, so a broken system does not look cheap per success.

1. Run `node --test model.test.mjs`.
2. Halve the throughput and predict the cost before running.
3. Expected: three passing tests. Use the real pricing source and state it with the result.

Synthetic prices and volumes only.

## Tiếng Việt

Node.js 22+. Dữ liệu giả lập; chỉ là mô hình, không chạy công cụ tải được nêu trong lab này.

Chi phí mỗi giao dịch gắn hiệu năng với tiền. Dùng số giao dịch thành công trong khung đo, không dùng số lần thử, để hệ thống lỗi không trông rẻ theo mỗi lần thành công.

1. Chạy `node --test model.test.mjs`.
2. Giảm một nửa thông lượng và dự đoán chi phí trước khi chạy.
3. Kỳ vọng: ba test đạt. Dùng nguồn giá thật và ghi nguồn cùng kết quả.

Chỉ dùng giá và khối lượng giả lập.
