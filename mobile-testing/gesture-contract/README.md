# Gesture boundary and hit targets / Ranh giới cử chỉ và vùng chạm

Canonical lesson 691. Original synthetic BookCart exercise (MIT). Requires Node.js 22+; no installation dependencies, device, cloud account or network required. This model is NOT an Android/iOS automation run. / Bài tập BookCart giả lập nguyên bản (MIT). Cần Node.js 22+; không cần cài phụ thuộc, thiết bị, tài khoản đám mây hay mạng. Mô hình KHÔNG phải lần chạy tự động hóa Android/iOS.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`model.mjs`](model.mjs) — Source or reference / Mã hoặc tài liệu.
- [`model.test.mjs`](model.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

**Objective and input:** A demo card uses a simplified gesture contract: movement ≥40 dp is swipe; otherwise duration ≥500 ms is long press; otherwise tap. Check half-open hit rectangles and boundary values.

1. Open this folder on a computer. Read `model.mjs` (the worked oracle) and the fixture inputs in `model.test.mjs`.
2. Predict the outcome for each named test, then run `node --test model.test.mjs`. Expected: 4 passing tests, 0 failures.
3. Compare your predictions with the worked solution: A 39 dp, 499 ms movement taps; exactly 40 dp swipes even at 500 ms; stationary 500 ms is long press. A point at the right edge of x=10 width=48 is outside.
4. Exercise: Use diagonal movement (24,32) and assert swipe because hypot=40. This is the demo's policy, not an OS gesture recognizer. Add a new assertion or test, rerun, and record your reasoning.
5. Device follow-up (not executed here): On authorized test app, verify tap, long press and swipe with real controls, multiple screen sizes and accessibility gestures. Record actual behavior, not timing estimates from this model.

**Troubleshooting:** Confirm Node 22+, the current directory and exact file names; failed assertions are evidence to investigate, not a reason to weaken expected results. Label model output separately from device observations. Never use production accounts or private data.

## Tiếng Việt

**Mục tiêu và dữ liệu:** Thẻ demo dùng hợp đồng cử chỉ đơn giản: di chuyển ≥40 dp là swipe; nếu không thì thời lượng ≥500 ms là long press; còn lại tap. Kiểm tra vùng chạm nửa mở và giá trị biên.

1. Mở thư mục này trên máy tính. Đọc `model.mjs` (oracle kiểm thử có lời giải) và dữ liệu fixture trong `model.test.mjs`.
2. Dự đoán kết quả từng test, sau đó chạy `node --test model.test.mjs`. Mong đợi: 4 test đạt, 0 lỗi.
3. So với lời giải: Di chuyển 39 dp, 499 ms là tap; đúng 40 dp là swipe dù 500 ms; đứng yên 500 ms là long press. Điểm tại cạnh phải x=10 rộng 48 nằm ngoài.
4. Bài tập: Dùng di chuyển chéo (24,32) và assert swipe vì hypot=40. Đây là chính sách demo, không phải nhận dạng cử chỉ OS. Thêm assertion hoặc test mới, chạy lại và ghi lý do.
5. Xác minh thiết bị (chưa chạy tại đây): Trên app test được phép, kiểm tra tap, long press và swipe trên nút thật, nhiều kích thước và cử chỉ hỗ trợ. Ghi hành vi thật, không ước tính thời gian từ mô hình.

**Khắc phục:** Xác nhận Node 22+, thư mục hiện tại và tên tệp chính xác; assertion lỗi là bằng chứng cần điều tra, không phải lý do làm yếu kết quả mong đợi. Ghi riêng đầu ra mô hình và quan sát thiết bị. Không dùng tài khoản sản xuất hoặc dữ liệu riêng tư.
