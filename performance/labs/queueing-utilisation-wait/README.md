# Queueing and utilisation / Hàng đợi và mức sử dụng

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`model.mjs`](model.mjs) — Source or reference / Mã hoặc tài liệu.
- [`model.test.mjs`](model.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

Node.js 22+. Synthetic data; model only, execution of the named load tool is not part of this lab.

A queue grows sharply as utilisation approaches 100 percent. This M/M/1 model shows why a tier that looks fine at 50 percent can fail at 90 percent, and why the time in system is not linear in load.

1. Run `node --test model.test.mjs`.
2. Predict the time in system at 95 percent utilisation before running.
3. Expected: three passing tests. The model assumes random arrivals and exponential service; real systems can differ.

Synthetic rates only.

## Tiếng Việt

Node.js 22+. Dữ liệu giả lập; chỉ là mô hình, không chạy công cụ tải được nêu trong lab này.

Hàng đợi tăng mạnh khi mức sử dụng tiến gần 100%. Mô hình M/M/1 này cho thấy vì sao một tầng trông ổn ở 50% có thể lỗi ở 90%, và vì sao thời gian trong hệ thống không tuyến tính theo tải.

1. Chạy `node --test model.test.mjs`.
2. Dự đoán thời gian trong hệ thống ở mức sử dụng 95% trước khi chạy.
3. Kỳ vọng: ba test đạt. Mô hình giả định đến ngẫu nhiên và thời gian phục vụ theo phân phối mũ; hệ thống thật có thể khác.

Chỉ dùng tốc độ giả lập.
