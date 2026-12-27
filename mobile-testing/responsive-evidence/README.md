# Orientation and viewport evidence / Bằng chứng xoay và vùng hiển thị

Canonical lesson 407. Original synthetic BookCart exercise (MIT). Requires Node.js 22+; no installation dependencies, device, cloud account or network required. This model is NOT an Android/iOS automation run. / Bài tập BookCart giả lập nguyên bản (MIT). Cần Node.js 22+; không cần cài phụ thuộc, thiết bị, tài khoản đám mây hay mạng. Mô hình KHÔNG phải lần chạy tự động hóa Android/iOS.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`model.mjs`](model.mjs) — Source or reference / Mã hoặc tài liệu.
- [`model.test.mjs`](model.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

**Objective and input:** A synthetic viewport is 360×640 dp with bottom inset 24 and keyboard 220. Use measured control rectangles to distinguish fully visible from clipped; accessibility labels and scrollability need separate evidence.

1. Open this folder on a computer. Read `model.mjs` (the worked oracle) and the fixture inputs in `model.test.mjs`.
2. Predict the outcome for each named test, then run `node --test model.test.mjs`. Expected: 4 passing tests, 0 failures.
3. Compare your predictions with the worked solution: The usable bottom is 396 dp. A button y=348 height=48 is fully visible; y=360 height=48 is clipped. Landscape re-evaluate with new dimensions rather than reuse portrait evidence.
4. Exercise: Reduce keyboard to 180 and assert the clipped rectangle now fits. A partially offscreen scrollable control is not automatically a failing product unless unreachable after scrolling. Add a new assertion or test, rerun, and record your reasoning.
5. Device follow-up (not executed here): Use a test build on compact and tablet widths, rotate while editing cart, increase text, open keyboard, scroll to Confirm. Record actual bounds, state retention and reachability.

**Troubleshooting:** Confirm Node 22+, the current directory and exact file names; failed assertions are evidence to investigate, not a reason to weaken expected results. Label model output separately from device observations. Never use production accounts or private data.

## Tiếng Việt

**Mục tiêu và dữ liệu:** Viewport giả lập 360×640 dp với inset đáy 24 và bàn phím 220. Dùng hình chữ nhật nút đo được để phân biệt hiện đủ và bị cắt; nhãn hỗ trợ và khả năng cuộn cần bằng chứng riêng.

1. Mở thư mục này trên máy tính. Đọc `model.mjs` (oracle kiểm thử có lời giải) và dữ liệu fixture trong `model.test.mjs`.
2. Dự đoán kết quả từng test, sau đó chạy `node --test model.test.mjs`. Mong đợi: 4 test đạt, 0 lỗi.
3. So với lời giải: Đáy vùng dùng được là 396 dp. Nút y=348 cao 48 hiện đủ; y=360 cao 48 bị cắt. Xoay ngang tính lại kích thước mới thay vì dùng bằng chứng dọc.
4. Bài tập: Giảm bàn phím còn 180 và assert hình chữ nhật bị cắt nay vừa. Nút ngoài màn hình có thể cuộn không tự động là lỗi sản phẩm trừ khi không thể truy cập sau cuộn. Thêm assertion hoặc test mới, chạy lại và ghi lý do.
5. Xác minh thiết bị (chưa chạy tại đây): Dùng build test trên màn hình nhỏ/tablet, xoay khi sửa giỏ, tăng chữ, mở bàn phím, cuộn tới Xác nhận. Ghi bounds thật, giữ trạng thái và khả năng truy cập.

**Khắc phục:** Xác nhận Node 22+, thư mục hiện tại và tên tệp chính xác; assertion lỗi là bằng chứng cần điều tra, không phải lý do làm yếu kết quả mong đợi. Ghi riêng đầu ra mô hình và quan sát thiết bị. Không dùng tài khoản sản xuất hoặc dữ liệu riêng tư.
