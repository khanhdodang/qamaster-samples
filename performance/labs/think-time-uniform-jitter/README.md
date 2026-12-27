# Think time with jitter / Thời gian nghỉ có độ lệch

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`model.mjs`](model.mjs) — Source or reference / Mã hoặc tài liệu.
- [`model.test.mjs`](model.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

Node.js 22+. Synthetic data; model only, execution of the named load tool is not part of this lab.

Real users pause for varying times. A think time with a spread models that variation, so virtual users do not all fire in lockstep. This model maps a uniform random value to a pause around a mean.

1. Run `node --test model.test.mjs`.
2. Change the spread to 2 and predict the minimum pause before running.
3. Expected: four passing tests. Using a fixed pause of zero is the lockstep case to avoid.

Synthetic values only. Locust and JMeter timers are not executed by this lab.

## Tiếng Việt

Node.js 22+. Dữ liệu giả lập; chỉ là mô hình, không chạy công cụ tải được nêu trong lab này.

Người dùng thật nghỉ những khoảng thời gian khác nhau. Thời gian nghỉ có độ lệch mô phỏng sự biến thiên đó, để người dùng ảo không gửi đồng loạt. Mô hình này ánh xạ một số ngẫu nhiên đều sang khoảng nghỉ quanh giá trị trung bình.

1. Chạy `node --test model.test.mjs`.
2. Đổi độ lệch thành 2 và dự đoán khoảng nghỉ tối thiểu trước khi chạy.
3. Kỳ vọng: bốn test đạt. Nghỉ cố định bằng 0 là trường hợp đồng loạt cần tránh.

Chỉ dùng giá trị giả lập. Lab này không chạy bộ hẹn giờ của Locust hay JMeter.
