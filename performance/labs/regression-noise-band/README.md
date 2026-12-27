# Regression noise band / Dải nhiễu khi phát hiện hồi quy

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`model.mjs`](model.mjs) — Source or reference / Mã hoặc tài liệu.
- [`model.test.mjs`](model.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

Node.js 22+. Synthetic data; model only, execution of the named load tool is not part of this lab.

A regression detector should not fire on normal run-to-run noise. This model flags a regression only when every candidate run exceeds the baseline band and a minimum relative increase, so one noisy run does not block a release.

1. Run `node --test model.test.mjs`.
2. Change the candidate to [850, 860] and predict the result before running.
3. Expected: four passing tests. The 10 percent minimum is an example policy; tune it from your own baseline spread.

Synthetic P95 values only. Gate decisions also need the environment and workload to match (lecture 671).

## Tiếng Việt

Node.js 22+. Dữ liệu giả lập; chỉ là mô hình, không chạy công cụ tải được nêu trong lab này.

Bộ phát hiện hồi quy không nên kích hoạt vì nhiễu bình thường giữa các lần chạy. Mô hình này chỉ đánh dấu hồi quy khi mọi lần chạy ứng viên đều vượt dải đường cơ sở và mức tăng tối thiểu, nên một lần nhiễu không chặn phát hành.

1. Chạy `node --test model.test.mjs`.
2. Đổi ứng viên thành [850, 860] và dự đoán kết quả trước khi chạy.
3. Kỳ vọng: bốn test đạt. Ngưỡng 10% chỉ là chính sách ví dụ; hãy điều chỉnh theo độ phân tán đường cơ sở của bạn.

Chỉ dùng P95 giả lập. Quyết định cổng cũng cần môi trường và tải công việc khớp nhau (bài 671).
