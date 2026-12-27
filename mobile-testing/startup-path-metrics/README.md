# Cold, warm and hot startup evidence / Bằng chứng khởi động cold, warm và hot

Canonical lesson 685. Original synthetic BookCart exercise (MIT). Requires Node.js 22+; no installation dependencies, device, cloud account or network required. This model is NOT an Android/iOS automation run. / Bài tập BookCart giả lập nguyên bản (MIT). Cần Node.js 22+; không cần cài phụ thuộc, thiết bị, tài khoản đám mây hay mạng. Mô hình KHÔNG phải lần chạy tự động hóa Android/iOS.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`model.mjs`](model.mjs) — Source or reference / Mã hoặc tài liệu.
- [`model.test.mjs`](model.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

**Objective and input:** Classify synthetic app-start records from explicit process and screen flags, then compute elapsed time from monotonic timestamps. Never infer path from duration alone.

1. Open this folder on a computer. Read `model.mjs` (the worked oracle) and the fixture inputs in `model.test.mjs`.
2. Predict the outcome for each named test, then run `node --test model.test.mjs`. Expected: 4 passing tests, 0 failures.
3. Compare your predictions with the worked solution: With no process, cold; process alive but screen recreated, warm; existing screen resumed, hot. 120→820 ms is 700 ms elapsed. A 50 ms cold trace remains cold; reject reversed timestamps.
4. Exercise: Compare two traces of 500 ms with different flags; assert distinct types and equal elapsed time. Add a new assertion or test, rerun, and record your reasoning.
5. Device follow-up (not executed here): Use OS-supported measurement tools on a sandbox build; record launch state, timestamps, device and repetitions. The flags here are an illustrative model, not a universal OS definition.

**Troubleshooting:** Confirm Node 22+, the current directory and exact file names; failed assertions are evidence to investigate, not a reason to weaken expected results. Label model output separately from device observations. Never use production accounts or private data.

## Tiếng Việt

**Mục tiêu và dữ liệu:** Phân loại bản ghi khởi động giả lập theo cờ tiến trình/màn hình, rồi tính thời gian từ timestamp đơn điệu. Không suy ra loại khởi động chỉ từ thời lượng.

1. Mở thư mục này trên máy tính. Đọc `model.mjs` (oracle kiểm thử có lời giải) và dữ liệu fixture trong `model.test.mjs`.
2. Dự đoán kết quả từng test, sau đó chạy `node --test model.test.mjs`. Mong đợi: 4 test đạt, 0 lỗi.
3. So với lời giải: Không có tiến trình là cold; tiến trình còn nhưng tạo lại màn hình là warm; resume màn hình cũ là hot. 120→820 ms là 700 ms. Trace cold 50 ms vẫn cold; từ chối timestamp đảo.
4. Bài tập: So hai trace 500 ms có cờ khác nhau; assert loại khác nhưng thời gian bằng nhau. Thêm assertion hoặc test mới, chạy lại và ghi lý do.
5. Xác minh thiết bị (chưa chạy tại đây): Dùng công cụ đo OS hỗ trợ trên build sandbox; ghi trạng thái mở, timestamp, thiết bị và số lần lặp. Cờ ở đây là mô hình minh họa, không định nghĩa OS phổ quát.

**Khắc phục:** Xác nhận Node 22+, thư mục hiện tại và tên tệp chính xác; assertion lỗi là bằng chứng cần điều tra, không phải lý do làm yếu kết quả mong đợi. Ghi riêng đầu ra mô hình và quan sát thiết bị. Không dùng tài khoản sản xuất hoặc dữ liệu riêng tư.
