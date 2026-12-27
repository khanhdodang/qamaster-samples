# k6 tagged thresholds / Ngưỡng k6 theo thẻ

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`model.mjs`](model.mjs) — Source or reference / Mã hoặc tài liệu.
- [`model.test.mjs`](model.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

Node.js 22+. Synthetic data; model only, execution of the named load tool is not part of this lab.

k6 thresholds can be tagged per transaction, so one slow journey cannot hide behind a fast global average. This model evaluates tagged thresholds from a summary object.

1. Run `node --test model.test.mjs`.
2. Change the search limit to 1000 and predict the result before running.
3. Expected: three passing tests. The `<` and `<=` boundary differs at exactly the limit.

Synthetic summary only. k6 is not executed by this lab.

## Tiếng Việt

Node.js 22+. Dữ liệu giả lập; chỉ là mô hình, không chạy công cụ tải được nêu trong lab này.

Ngưỡng k6 có thể đặt theo thẻ từng giao dịch, nên một hành trình chậm không bị che bởi trung bình chung nhanh. Mô hình này đánh giá ngưỡng theo thẻ từ một đối tượng tóm tắt.

1. Chạy `node --test model.test.mjs`.
2. Đổi ngưỡng tìm kiếm thành 1000 và dự đoán kết quả trước khi chạy.
3. Kỳ vọng: ba test đạt. Toán tử `<` và `<=` khác nhau đúng tại ngưỡng.

Chỉ là tóm tắt giả lập. Lab này không chạy k6.
