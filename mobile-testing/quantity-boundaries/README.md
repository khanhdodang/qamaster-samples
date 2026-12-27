# Mobile keyboard input boundaries / Biên đầu vào bàn phím di động

Canonical lesson 704. Original synthetic BookCart exercise (MIT). Requires Node.js 22+; no installation dependencies, device, cloud account or network required. This model is NOT an Android/iOS automation run. / Bài tập BookCart giả lập nguyên bản (MIT). Cần Node.js 22+; không cần cài phụ thuộc, thiết bị, tài khoản đám mây hay mạng. Mô hình KHÔNG phải lần chạy tự động hóa Android/iOS.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`model.mjs`](model.mjs) — Source or reference / Mã hoặc tài liệu.
- [`model.test.mjs`](model.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

**Objective and input:** Demo cart accepts an ASCII integer quantity from 1–99, no sign, leading zero, whitespace or decimal. A numeric keyboard is not validation; pasted input must also be checked.

1. Open this folder on a computer. Read `model.mjs` (the worked oracle) and the fixture inputs in `model.test.mjs`.
2. Predict the outcome for each named test, then run `node --test model.test.mjs`. Expected: 4 passing tests, 0 failures.
3. Compare your predictions with the worked solution: 1 and 99 pass; 0, 100, 01, 1.0, '+1', ' 1', blank and non-ASCII digits fail under the stated demo contract. Accepted text returns a numeric quantity, invalid text leaves prior value unchanged.
4. Exercise: With existing quantity 2, edit to '100' then '99'; assert the first rejected without mutation and second applied. Add a new assertion or test, rerun, and record your reasoning.
5. Device follow-up (not executed here): On a sandbox form, test typing, paste, hardware keyboard, IME and invalid submits. Confirm error message and retained value; real international input rules require product decision.

**Troubleshooting:** Confirm Node 22+, the current directory and exact file names; failed assertions are evidence to investigate, not a reason to weaken expected results. Label model output separately from device observations. Never use production accounts or private data.

## Tiếng Việt

**Mục tiêu và dữ liệu:** Giỏ demo nhận số nguyên ASCII từ 1–99, không dấu, số 0 đầu, khoảng trắng hay thập phân. Bàn phím số không phải validation; dữ liệu paste cũng phải kiểm tra.

1. Mở thư mục này trên máy tính. Đọc `model.mjs` (oracle kiểm thử có lời giải) và dữ liệu fixture trong `model.test.mjs`.
2. Dự đoán kết quả từng test, sau đó chạy `node --test model.test.mjs`. Mong đợi: 4 test đạt, 0 lỗi.
3. So với lời giải: 1 và 99 đạt; 0, 100, 01, 1.0, '+1', ' 1', rỗng và chữ số ngoài ASCII lỗi theo hợp đồng demo. Text hợp lệ trả số lượng, sai giữ giá trị cũ.
4. Bài tập: Với số lượng cũ 2, chỉnh '100' rồi '99'; assert lần đầu bị từ chối không sửa, lần sau áp dụng. Thêm assertion hoặc test mới, chạy lại và ghi lý do.
5. Xác minh thiết bị (chưa chạy tại đây): Trên form sandbox, kiểm thử nhập, paste, bàn phím vật lý, IME và submit sai. Xác nhận thông báo lỗi và giá trị giữ; quy tắc nhập quốc tế thực cần quyết định sản phẩm.

**Khắc phục:** Xác nhận Node 22+, thư mục hiện tại và tên tệp chính xác; assertion lỗi là bằng chứng cần điều tra, không phải lý do làm yếu kết quả mong đợi. Ghi riêng đầu ra mô hình và quan sát thiết bị. Không dùng tài khoản sản xuất hoặc dữ liệu riêng tư.
