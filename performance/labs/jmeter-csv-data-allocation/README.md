# JMeter CSV data allocation / Phân bổ dữ liệu CSV trong JMeter

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`model.mjs`](model.mjs) — Source or reference / Mã hoặc tài liệu.
- [`model.test.mjs`](model.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

Node.js 22+. Synthetic data; model only, execution of the named load tool is not part of this lab.

Use the JMeter CSV Data Set Config choice between Recycle on EOF and Stop thread on EOF. This model shows which row each virtual user receives and how many users would repeat data or stop early.

1. Run `node --test model.test.mjs` from this folder.
2. Change `users` and `rows` in a test and predict the reuse count before running.
3. Expected: three passing tests. A 300-user run with a 100-row file reuses 200 rows under Recycle, or stops 200 users under Stop.

Synthetic model only. JMeter itself is not executed by this lab.

## Tiếng Việt

Node.js 22+. Dữ liệu giả lập; chỉ là mô hình, không chạy công cụ tải được nêu trong lab này.

Trong JMeter, CSV Data Set Config có hai lựa chọn: Recycle on EOF (quay lại dòng đầu) và Stop thread on EOF (dừng luồng khi hết tệp). Mô hình này cho thấy mỗi người dùng ảo nhận dòng nào và bao nhiêu người dùng sẽ lặp dữ liệu hoặc dừng sớm.

1. Chạy `node --test model.test.mjs` trong thư mục này.
2. Đổi `users` và `rows` trong một test và dự đoán số lần lặp trước khi chạy.
3. Kỳ vọng: ba test đạt. Lần chạy 300 người dùng với tệp 100 dòng lặp 200 dòng ở Recycle, hoặc dừng 200 người dùng ở Stop.

Chỉ là mô hình giả lập. Lab này không chạy JMeter thật.
