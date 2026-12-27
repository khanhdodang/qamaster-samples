# Locust weighted task mix / Tỷ lệ tác vụ có trọng số trong Locust

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`model.mjs`](model.mjs) — Source or reference / Mã hoặc tài liệu.
- [`model.test.mjs`](model.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

Node.js 22+. Synthetic data; model only, execution of the named load tool is not part of this lab.

Locust tasks with weights set how often each task is chosen. The weights define the intended mix; the executed counts show what actually ran. Short runs can drift, so compare shares with a tolerance rather than exact counts.

1. Run `node --test model.test.mjs`.
2. Pass counts that match the weights exactly and confirm the deviation is zero.
3. Expected: four passing tests.

Synthetic counts only. Locust is not executed by this lab.

## Tiếng Việt

Node.js 22+. Dữ liệu giả lập; chỉ là mô hình, không chạy công cụ tải được nêu trong lab này.

Tác vụ Locust có trọng số quyết định tần suất mỗi tác vụ được chọn. Trọng số là tỷ lệ dự định; số lần thực thi là những gì thực sự đã chạy. Lần chạy ngắn có thể lệch, nên so tỷ lệ với một dung sai thay vì so số đếm chính xác.

1. Chạy `node --test model.test.mjs`.
2. Nhập số đếm khớp đúng trọng số và xác nhận độ lệch bằng 0.
3. Kỳ vọng: bốn test đạt.

Chỉ dùng số đếm giả lập. Lab này không chạy Locust.
