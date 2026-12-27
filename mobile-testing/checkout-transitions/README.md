# Checkout state transitions / Chuyển trạng thái thanh toán

Canonical lesson 705. Original synthetic BookCart exercise (MIT). Requires Node.js 22+; no installation dependencies, device, cloud account or network required. This model is NOT an Android/iOS automation run. / Bài tập BookCart giả lập nguyên bản (MIT). Cần Node.js 22+; không cần cài phụ thuộc, thiết bị, tài khoản đám mây hay mạng. Mô hình KHÔNG phải lần chạy tự động hóa Android/iOS.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`model.mjs`](model.mjs) — Source or reference / Mã hoặc tài liệu.
- [`model.test.mjs`](model.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

**Objective and input:** A sandbox checkout progresses Cart → Address → Payment → Confirmed. Declined payment stays on Payment; confirmation creates one order only after address and authorized payment.

1. Open this folder on a computer. Read `model.mjs` (the worked oracle) and the fixture inputs in `model.test.mjs`.
2. Predict the outcome for each named test, then run `node --test model.test.mjs`. Expected: 4 passing tests, 0 failures.
3. Compare your predictions with the worked solution: Advance with a valid rule to Address then Payment; decline keeps payment and zero orders. Approved becomes Confirmed with O7; further approval and Back do not create another order. Invalid state transitions return the unchanged state.
4. Exercise: Try approval before entering Address. Assert no order and no state change, then follow valid path. Add a new assertion or test, rerun, and record your reasoning.
5. Device follow-up (not executed here): With authorized sandbox payment and a seeded cart, test valid/invalid address, decline, back and repeated submission. Compare exact sandbox order count with UI.

**Troubleshooting:** Confirm Node 22+, the current directory and exact file names; failed assertions are evidence to investigate, not a reason to weaken expected results. Label model output separately from device observations. Never use production accounts or private data.

## Tiếng Việt

**Mục tiêu và dữ liệu:** Thanh toán sandbox tiến theo Giỏ → Địa chỉ → Thanh toán → Xác nhận. Thanh toán bị từ chối giữ ở Thanh toán; xác nhận tạo đúng một đơn sau địa chỉ và thanh toán được phép.

1. Mở thư mục này trên máy tính. Đọc `model.mjs` (oracle kiểm thử có lời giải) và dữ liệu fixture trong `model.test.mjs`.
2. Dự đoán kết quả từng test, sau đó chạy `node --test model.test.mjs`. Mong đợi: 4 test đạt, 0 lỗi.
3. So với lời giải: Tiến theo quy tắc hợp lệ tới Địa chỉ rồi Thanh toán; decline giữ thanh toán và không có đơn. Approved thành Confirmed với O7; duyệt tiếp và Back không tạo đơn mới. Chuyển sai trả trạng thái không đổi.
4. Bài tập: Thử approval trước Địa chỉ. Assert không đơn và không đổi trạng thái, rồi theo đường hợp lệ. Thêm assertion hoặc test mới, chạy lại và ghi lý do.
5. Xác minh thiết bị (chưa chạy tại đây): Với thanh toán sandbox được phép và giỏ mẫu, kiểm tra địa chỉ hợp lệ/sai, decline, back và gửi lặp. So số đơn sandbox chính xác với UI.

**Khắc phục:** Xác nhận Node 22+, thư mục hiện tại và tên tệp chính xác; assertion lỗi là bằng chứng cần điều tra, không phải lý do làm yếu kết quả mong đợi. Ghi riêng đầu ra mô hình và quan sát thiết bị. Không dùng tài khoản sản xuất hoặc dữ liệu riêng tư.
