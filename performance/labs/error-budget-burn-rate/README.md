# Error budget burn rate / Tốc độ tiêu hao ngân sách lỗi

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`model.mjs`](model.mjs) — Source or reference / Mã hoặc tài liệu.
- [`model.test.mjs`](model.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

Node.js 22+. Synthetic data; model only, execution of the named load tool is not part of this lab.

An SLO burn rate says how fast the error budget is being spent. A burn of 1 spends the budget exactly over the window; 2 spends it in half the window. Performance tests can estimate the effect of a change before release.

1. Run `node --test model.test.mjs`.
2. Change the error rate to 0.001 and predict the burn rate before running.
3. Expected: three passing tests. The threshold of 2 is an example policy, not a standard.

Synthetic rates only.

## Tiếng Việt

Node.js 22+. Dữ liệu giả lập; chỉ là mô hình, không chạy công cụ tải được nêu trong lab này.

Tốc độ tiêu hao SLO (burn rate) cho biết ngân sách lỗi đang bị tiêu nhanh đến đâu. Burn bằng 1 nghĩa là tiêu hết ngân sách đúng trong khung; bằng 2 nghĩa là tiêu hết trong nửa khung. Kiểm thử hiệu năng có thể ước tính tác động của thay đổi trước khi phát hành.

1. Chạy `node --test model.test.mjs`.
2. Đổi tỷ lệ lỗi thành 0,001 và dự đoán burn rate trước khi chạy.
3. Kỳ vọng: ba test đạt. Ngưỡng 2 chỉ là chính sách ví dụ, không phải tiêu chuẩn.

Chỉ dùng tỷ lệ giả lập.
