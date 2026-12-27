# Uninstall and reinstall state / Trạng thái gỡ và cài lại

Canonical lesson 697. Original synthetic BookCart exercise (MIT). Requires Node.js 22+; no installation dependencies, device, cloud account or network required. This model is NOT an Android/iOS automation run. / Bài tập BookCart giả lập nguyên bản (MIT). Cần Node.js 22+; không cần cài phụ thuộc, thiết bị, tài khoản đám mây hay mạng. Mô hình KHÔNG phải lần chạy tự động hóa Android/iOS.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`model.mjs`](model.mjs) — Source or reference / Mã hoặc tài liệu.
- [`model.test.mjs`](model.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

**Objective and input:** Demo policy says local draft and session are removed during a modeled uninstall; sandbox server order history belongs to the account. Reinstall starts signed out and restores history only after sign-in.

1. Open this folder on a computer. Read `model.mjs` (the worked oracle) and the fixture inputs in `model.test.mjs`.
2. Predict the outcome for each named test, then run `node --test model.test.mjs`. Expected: 4 passing tests, 0 failures.
3. Compare your predictions with the worked solution: Uninstall removes local draft/session and keeps synthetic server orders. Reinstall shows no order before sign-in. Signing in as A1 shows only A1 history; A2 never sees A1 orders.
4. Exercise: Add A2 order O8 and verify switching accounts after reinstall exposes only the signed-in account. This is an explicit demo policy, not universal OS backup behavior. Add a new assertion or test, rerun, and record your reasoning.
5. Device follow-up (not executed here): On an authorized app with sandbox records, compare update vs clear-data vs uninstall/reinstall, record OS backup settings and actual session/data behavior. Never delete a real user's data.

**Troubleshooting:** Confirm Node 22+, the current directory and exact file names; failed assertions are evidence to investigate, not a reason to weaken expected results. Label model output separately from device observations. Never use production accounts or private data.

## Tiếng Việt

**Mục tiêu và dữ liệu:** Chính sách demo: nháp cục bộ và phiên bị xóa khi mô phỏng gỡ app; lịch sử đơn sandbox thuộc tài khoản. Cài lại bắt đầu đăng xuất và chỉ khôi phục lịch sử sau đăng nhập.

1. Mở thư mục này trên máy tính. Đọc `model.mjs` (oracle kiểm thử có lời giải) và dữ liệu fixture trong `model.test.mjs`.
2. Dự đoán kết quả từng test, sau đó chạy `node --test model.test.mjs`. Mong đợi: 4 test đạt, 0 lỗi.
3. So với lời giải: Gỡ app xóa nháp/phiên cục bộ và giữ đơn server giả lập. Cài lại không hiện đơn trước đăng nhập. Đăng nhập A1 chỉ hiện lịch sử A1; A2 không thấy đơn A1.
4. Bài tập: Thêm đơn O8 của A2 và xác minh đổi tài khoản sau cài lại chỉ hiện tài khoản đã đăng nhập. Đây là chính sách demo, không phải hành vi backup OS phổ quát. Thêm assertion hoặc test mới, chạy lại và ghi lý do.
5. Xác minh thiết bị (chưa chạy tại đây): Trên app được phép có bản ghi sandbox, so cập nhật, xóa dữ liệu, gỡ/cài lại; ghi cài đặt backup OS và hành vi phiên/dữ liệu thật. Không xóa dữ liệu người thật.

**Khắc phục:** Xác nhận Node 22+, thư mục hiện tại và tên tệp chính xác; assertion lỗi là bằng chứng cần điều tra, không phải lý do làm yếu kết quả mong đợi. Ghi riêng đầu ra mô hình và quan sát thiết bị. Không dùng tài khoản sản xuất hoặc dữ liệu riêng tư.
